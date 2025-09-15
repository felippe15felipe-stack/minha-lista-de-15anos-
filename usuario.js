let presentes = JSON.parse(localStorage.getItem('presentes')) || [];
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
let usuarioAtual = null;

function loginUsuario(){
  const tel = document.getElementById('telefone').value;
  if(!tel) return alert('Informe o telefone');
  usuarioAtual = usuarios.find(u=>u.telefone===tel);
  if(!usuarioAtual){usuarioAtual={telefone:tel,itensEscolhidos:[]}; usuarios.push(usuarioAtual); localStorage.setItem('usuarios', JSON.stringify(usuarios));}
  document.getElementById('usuarioPanel')?.style.display='block';
  renderListaUsuario();
  renderItensEscolhidos();
}

function renderListaUsuario(){
  const lista = document.getElementById('listaPresentes');
  lista.innerHTML='';
  presentes.forEach(p => {
    let div = document.createElement('div'); div.classList.add('item');
    div.innerHTML=`<div><strong>${p.nome}</strong><br>${p.descricao}<br>Quantidade: ${p.quantidade}</div>`;
    let btn=document.createElement('button'); btn.innerText='Quero Presentear';
    btn.disabled=p.quantidade===0 || usuarioAtual.itensEscolhidos.includes(p.id);
    btn.onclick=()=>{
      if(confirm('Você realmente deseja escolher este presente?')){
        p.quantidade--; p.escolhidos.push(usuarioAtual.telefone); usuarioAtual.itensEscolhidos.push(p.id);
        localStorage.setItem('presentes', JSON.stringify(presentes));
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        renderListaUsuario(); renderItensEscolhidos();
        alert('Muito obrigado! Nos vemos na festa, conto com sua presença. Vamos aproveitar e nos divertir juntos.');
      }
    };
    div.appendChild(btn);
    lista.appendChild(div);
  });
}

function renderItensEscolhidos(){
  const container=document.getElementById('itensEscolhidos');
  container.innerHTML='';
  usuarioAtual.itensEscolhidos.forEach(id=>{
    let p=presentes.find(x=>x.id===id);
    if(p){let div=document.createElement('div'); div.classList.add('escolhido-item'); div.innerText=p.nome + ' - ' + p.descricao; container.appendChild(div);}
  });
}