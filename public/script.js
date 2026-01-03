let dataAtual = new Date(); 
const API_URL = '../src/controlador.php';

window.onload = () => {
    renderizarMes();
    buscarDados();
    
    document.getElementById('modalTransacao').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modalTransacao')) fecharModal();
    });
};

const renderizarMes = () => {
    const opcoes = { month: 'long', year: 'numeric' };
    const texto = dataAtual.toLocaleDateString('pt-BR', opcoes);
    document.getElementById('displayMes').innerText = texto.charAt(0).toUpperCase() + texto.slice(1);
};

const mudarMes = (direcao) => {
    dataAtual.setMonth(dataAtual.getMonth() + direcao);
    renderizarMes();
    buscarDados(); 
};

const buscarDados = async () => {
    const mes = dataAtual.getMonth() + 1; 
    const ano = dataAtual.getFullYear();
    const tbody = document.getElementById('listaTransacoes');
    const feedback = document.getElementById('feedback');
    
    tbody.innerHTML = '';
    feedback.style.display = 'none';

    try {
        const resp = await fetch(`${API_URL}?mes=${mes}&ano=${ano}`);
        const json = await resp.json();
        
        if (json.erro) throw new Error(json.erro);

        atualizarCards(json.resumo);
        
        if (json.dados.length === 0) {
            feedback.style.display = 'block';
        } else {
            json.dados.forEach(renderizarLinha);
        }

    } catch (e) {
        console.error(e);
        alert('Erro ao carregar dados.');
    }
};

const atualizarCards = (resumo) => {
    const fmt = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
    
    document.getElementById('saldoTotal').innerText = fmt(resumo.saldo);
    document.getElementById('totalEntradas').innerText = fmt(resumo.entradas);
    document.getElementById('totalSaidas').innerText = fmt(resumo.saidas);
};

const renderizarLinha = (item) => {
    const tbody = document.getElementById('listaTransacoes');
    const tr = document.createElement('tr');
    
    const dataFmt = item.data_movimentacao.split('-').reverse().slice(0, 2).join('/'); // DD/MM
    const fmtValor = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.valor);
    const isReceita = item.tipo === 'receita';
    const isPago = item.pago === true || item.pago === 't';
    const corValor = isReceita ? 'var(--success-text)' : 'var(--text-primary)';
    
    let statusHtml = '';
    if (isReceita) {
        statusHtml = `<span class="badge" style="background:#def7ec; color:#03543f"><i class="ph-bold ph-check"></i> Recebido</span>`;
    } else {
        if (isPago) {
            statusHtml = `<div class="status-check status-paid" onclick="mudarStatus(${item.id})"><i class="ph-bold ph-check"></i> Pago</div>`;
        } else {
            statusHtml = `<div class="status-check status-pending" onclick="mudarStatus(${item.id})"><i class="ph-bold ph-clock"></i> Pendente</div>`;
        }
    }

    tr.innerHTML = `
        <td>${dataFmt}</td>
        <td>
            <strong>${item.descricao}</strong>
        </td>
        <td><span class="badge type-${item.classificacao}">${item.classificacao}</span></td>
        <td style="color: ${corValor}; font-weight:700;">${fmtValor}</td>
        <td>${statusHtml}</td>
        <td style="text-align: right;">
            <button onclick="excluir(${item.id})" style="border:none; background:none; cursor:pointer; color:#999;"><i class="ph-bold ph-trash"></i></button>
        </td>
    `;
    tbody.appendChild(tr);
};

window.ajustarFormulario = () => {
    const tipo = document.getElementById('tipo').value;
    const divPago = document.getElementById('divPago');
    
    if (tipo === 'receita') {
        divPago.style.display = 'none'; 
        document.getElementById('pago').checked = true; 
    } else {
        divPago.style.display = 'flex'; 
        document.getElementById('pago').checked = false;
    }
};

window.mudarStatus = async (id) => {
    await fetch(`${API_URL}?acao=mudar_status&id=${id}`, { method: 'POST', body: JSON.stringify({id}) });
    buscarDados();
};

window.excluir = async (id) => {
    if(confirm('Tem certeza?')) {
        await fetch(`${API_URL}?acao=excluir&id=${id}`, { method: 'POST', body: JSON.stringify({id}) });
        buscarDados();
    }
};

window.abrirModal = () => {
    document.getElementById('modalTransacao').classList.add('open');
    document.getElementById('data').valueAsDate = new Date();
    ajustarFormulario();
};

window.fecharModal = () => {
    document.getElementById('modalTransacao').classList.remove('open');
};

document.getElementById('formFinancas').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const dados = {
        tipo: document.getElementById('tipo').value,
        descricao: document.getElementById('descricao').value,
        valor: document.getElementById('valor').value,
        data: document.getElementById('data').value,
        classificacao: document.getElementById('classificacao').value,
        categoria: document.getElementById('categoria').value,
        pago: document.getElementById('pago').checked
    };

    const resp = await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(dados)
    });
    
    const json = await resp.json();
    if(json.ok) {
        fecharModal();
        e.target.reset();
        buscarDados();
    } else {
        alert('Erro: ' + json.erro);
    }
});