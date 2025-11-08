

document.addEventListener('DOMContentLoaded', function() {
    console.log('Stranica učitana!');
    
    provjeriFormu();      
    animirajSlike();     
    napraviDugme();       
});




function provjeriFormu() {
  
    const forma = document.querySelector('form');
    
    if (!forma) return;
    
    forma.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
       
        const ime = document.getElementById('ime').value;
        const email = document.getElementById('email').value;
        const poruka = document.getElementById('poruka').value;
    
        if (ime === '') {
            alert('Unesite ime!');
            return;
        }
        
        if (email === '') {
            alert('Unesite email!');
            return;
        }
        
        if (poruka === '') {
            alert('Unesite poruku!');
            return;
        }
        
       
        if (!email.includes('@')) {
            alert('email mora imati @');
            return;
        }
        
        if (poruka.length < 10) {
            alert('Poruka mora imati bar 10 slova');
            return;
        }
        
        alert(' Hvala ' + ime + '! Poruka je poslana.');
        forma.reset(); 
    });
}




function animirajSlike() {
  
    const slike = document.querySelectorAll('.gallery-item img');
    slike.forEach(function(slika) {
        
        slika.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = '0.3s';     
        });
        
        slika.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)'; 
        });
        
    
        slika.addEventListener('click', function() {
            prikaziVeliku(this.src); 
        });
    });
}



function prikaziVeliku(adresaSlike) {


    const pozadina = document.createElement('div');
    pozadina.style.position = 'fixed';
    pozadina.style.top = '0';
    pozadina.style.left = '0';
    pozadina.style.width = '100%';
    pozadina.style.height = '100%';
    pozadina.style.background = 'rgba(0, 0, 0, 0.9)';
    pozadina.style.display = 'flex';
    pozadina.style.justifyContent = 'center';
    pozadina.style.alignItems = 'center';
    pozadina.style.zIndex = '1000';
    pozadina.style.cursor = 'zoom-out';


 
    const velikaSlika = document.createElement('img');
    velikaSlika.src = adresaSlike;
    velikaSlika.style.maxWidth = '90%';
    velikaSlika.style.maxHeight = '90%';
    velikaSlika.style.borderRadius = '10px';
    velikaSlika.style.boxShadow = '0 0 20px rgba(255,255,255,0.3)';
    velikaSlika.style.transition = 'transform 0.3s ease';


  
    pozadina.appendChild(velikaSlika);
    document.body.appendChild(pozadina);


    pozadina.addEventListener('click', function() {
        document.body.removeChild(pozadina);
    });
}




function napraviDugme() {
  
    const dugme = document.createElement('button');
    dugme.innerHTML = '↑'; 
    
  
    dugme.style.position = 'fixed';
    dugme.style.bottom = '80px';
    dugme.style.right = '20px';
    dugme.style.width = '50px';
    dugme.style.height = '50px';
    dugme.style.borderRadius = '50%';
    dugme.style.background = '#b889c6';
    dugme.style.color = 'white';
    dugme.style.border = 'none';
    dugme.style.fontSize = '24px';
    dugme.style.cursor = 'pointer';
    dugme.style.display = 'none'; 
    dugme.style.zIndex = '999';
    
 
    document.body.appendChild(dugme);
    
  
    window.addEventListener('scroll', function() {
      
        if (window.scrollY > 300) {
            dugme.style.display = 'block'; 
        } else {
            dugme.style.display = 'none'; 
        }
    });
    
 
    dugme.addEventListener('click', function() {
        window.scrollTo({
            top: 0,           
            behavior: 'smooth' 
        });
    });
}