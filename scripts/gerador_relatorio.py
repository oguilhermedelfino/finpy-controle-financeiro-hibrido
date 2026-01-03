import sys
import os
import psycopg2
import pandas as pd
from fpdf import FPDF
from datetime import datetime

DB_CONFIG = {
    'dbname': 'finpy_db', 
    'user': 'postgres',
    'password': '', #SENHA DO POSTGRE
    'host': 'localhost',
    'port': '' #PORTA DO POSTGRE
}

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 15)
        self.cell(0, 10, 'FinPy Manager - Relatorio Financeiro', 0, 1, 'C')
        self.ln(10)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, f'Pagina {self.page_no()}', 0, 0, 'C')

def main():
    conn = None
    try:
        conn = psycopg2.connect(**DB_CONFIG)

        query = "SELECT data_movimentacao, descricao, tipo, valor FROM movimentacoes ORDER BY data_movimentacao DESC"
        df = pd.read_sql_query(query, conn)
        
        pdf = PDF()
        pdf.add_page()
        pdf.set_font("Arial", size=12)

        pdf.set_fill_color(240, 240, 240)
        pdf.cell(35, 10, 'Data', 1, 0, 'C', 1)
        pdf.cell(85, 10, 'Descricao', 1, 0, 'C', 1)
        pdf.cell(30, 10, 'Tipo', 1, 0, 'C', 1)
        pdf.cell(40, 10, 'Valor', 1, 1, 'C', 1)

        pdf.set_font("Arial", size=10)
        total = 0
        
        for _, row in df.iterrows():
            valor = float(row['valor'])
            tipo = row['tipo']
            
            if tipo == 'receita':
                total += valor
                pdf.set_text_color(0, 100, 0)
            else:
                total -= valor
                pdf.set_text_color(200, 0, 0)

            data_mov = row['data_movimentacao']
            if isinstance(data_mov, str):
                data_obj = datetime.strptime(data_mov, '%Y-%m-%d') 
                data_fmt = data_obj.strftime('%d/%m/%Y')
            else:
                data_fmt = data_mov.strftime('%d/%m/%Y')
            
            pdf.cell(35, 10, data_fmt, 1)
            pdf.cell(85, 10, str(row['descricao'])[:45], 1) 
            pdf.cell(30, 10, tipo.capitalize(), 1, 0, 'C')
            pdf.cell(40, 10, f"R$ {valor:.2f}", 1, 1, 'R')
            
            pdf.set_text_color(0, 0, 0)

        pdf.ln(10)
        pdf.set_font("Arial", 'B', 12)
        pdf.cell(0, 10, f"Saldo Final: R$ {total:.2f}", 0, 1, 'R')

        script_dir = os.path.dirname(os.path.abspath(__file__))
        filename = f"relatorio_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        full_path = os.path.join(script_dir, filename)
        
        pdf.output(full_path)
        print(full_path)

    except Exception as e:
        print(f"Erro Python: {str(e)}")
    
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    main()