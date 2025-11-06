const historico = document.querySelector('#historico');
const vSenha = document.querySelector('#senha');
let senhaNormal = localStorage.getItem('senhaNormal');
let senhaPreferencial = localStorage.getItem('senhaPreferencial');
let ultSenha = localStorage.getItem('ultSenha');

if (!senhaNormal)
senhaNormal = 0;
if (!senhaPreferencial)
senhaPreferencial = 0;
if (!ultSenha)
ultSenha = 'N';

mostrarSenha();

window.addEventListener('keydown', function(e){
    if (e.key == 'n'  || e.key== 'N'){
        senhaNormal++;
        ultSenha = 'N';
    } else if(e.key == 'p' || e.key == 'P'){
        senhaPreferencial++;
        ultSenha = 'P';
    }
    localStorage.setItem('senhaNormal', senhaNormal);
    localStorage.setItem('senhaPreferencial', senhaPreferencial);
    localStorage.setItem('ultSenha', ultSenha);

    mostrarSenha();
});

function mostrarSenha(){
    if (ultSenha=='N') {
        vSenha.innerHTML = 'N' + senhaNormal.toLocaleString('pt-br', {minimumIntegerDigits: 3});
historico.innerHTML += `<div class="alert alert-primary" role="alert">Senha <strong>N${senhaNormal.toLocaleString('pt-br', {minimumIntegerDigits: 3})}</strong> gerada!</div>`;
    } else {
        vSenha.innerHTML = 'P' + senhaPreferencial.toLocaleString('pt-br', {minimumIntegerDigits: 3});
        historico.innerHTML += `<div class="alert alert-primary" role="alert">Senha <strong>P${senhaPreferencial.toLocaleString('pt-br', {minimumIntegerDigits: 3})}</strong> gerada!</div>`;
    }
}

function  atualizarrelogio(){
    const horaHoje = new Date();
    document.getElementById("relogio").textContent = horaHoje.toLocaleTimeString();
}
setInterval(atualizarrelogio, 1000);
