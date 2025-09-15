let presentes = JSON.parse(localStorage.getItem('presentes')) || [];
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

function loginAdmin(){
  const senha = document.getElementById('adminSenha')?.value;
  if(senha==='felippeadm'){
    document.getElementById('adminPanel').style.display='block';
    renderListaAdmin();
    renderEscolhasUsuarios();
  } else {
    document.getElementById('loginError').innerText='Senha incorreta!';
  }
}

document.getElementById("formPresente")?.addEventListener("submit", function(e){
  e.preventDefault();
  let nome = document.getElementById("nome").value;
  let descricao = document.getElementById("descricao").value;
  let quantidade = parseInt(document.getElementById("quantidade").value);
  presentes.push({id:presentes.length>0 ? Math.max(...presentes.map(p=>p.id))+1:1, nome, descricao, quantidade, escolhidos:[]});
  localStorage.setItem('presentes', JSON.stringify(presentes));
  this.reset();
  renderListaAdmin();
  renderEscolhasUsuarios();
});

function renderListaAdmin(){
  const adminLista = document.getElementById("adminLista");
  adminLista.innerHTML='';
  presentes.forEach(p => {
    let div=document.createElement('div');
    div.classList.add('admin-item');
    div.innerHTML = `<span>${p.nome} (Qtd: ${p.quantidade} | Escolhidos: ${p.escolhidos.length})</span>
    <div>
      <button onclick="editar(${p.id})">✏️ Editar</button>
      <button onclick="remover(${p.id})">❌ Excluir</button>
    </div>`;
    adminLista.appendChild(div);
  });
}

function renderEscolhasUsuarios(){
  const container = document.getElementById('usuarioEscolhas');
  container.innerHTML='';
  presentes.forEach(p => {
    if(p.escolhidos.length>0){
      let div = document.createElement('div');
      div.classList.add('escolhido-item');
      div.innerHTML = `<strong>${p.nome}</strong>: ${p.escolhidos.join(', ')}`;
      container.appendChild(div);
    }
  });
}

function editar(id){
  let p = presentes.find(x=>x.id===id);
  let nome = prompt('Novo nome', p.nome);
  let desc = prompt('Nova descrição', p.descricao);
  let qtd = prompt('Nova quantidade', p.quantidade);
  if(nome && desc && qtd){p.nome=nome; p.descricao=desc; p.quantidade=parseInt(qtd); localStorage.setItem('presentes', JSON.stringify(presentes)); renderListaAdmin(); renderEscolhasUsuarios();}
}

function remover(id){
  presentes = presentes.filter(p=>p.id!==id);
  localStorage.setItem('presentes', JSON.stringify(presentes));
  renderListaAdmin();
  renderEscolhasUsuarios();
}