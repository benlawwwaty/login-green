document.addEventListener('DOMContentLoaded', function(){
    const grid = document.getElementById('grid');
  
    // بناء شبكة 10x15
    function buildGrid(){
      grid.innerHTML = '';
      const totalCells = 150; // 10x15
      for(let i=0; i<totalCells; i++){
        const cell = document.createElement('div');
        cell.className = 'cell';
        grid.appendChild(cell);
  
        // Hover effect
        cell.addEventListener('mouseenter', ()=> {
          cell.classList.add('active');
        });
        cell.addEventListener('mouseleave', ()=> {
          cell.classList.remove('active');
        });
      }
    }
  
    buildGrid();
  
    // تبديل بين login / signup
    const loginCard = document.getElementById('loginCard');
    const signupCard = document.getElementById('signupCard');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
  
    if(showSignup){
      showSignup.addEventListener('click', (e)=>{
        e.preventDefault();
        loginCard.classList.add('hidden');
        signupCard.classList.remove('hidden');
      });
    }
  
    if(showLogin){
      showLogin.addEventListener('click', (e)=>{
        e.preventDefault();
        signupCard.classList.add('hidden');
        loginCard.classList.remove('hidden');
      });
    }
  });