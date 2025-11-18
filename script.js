// Aquí puedes agregar funciones JS para el menú si lo necesitas
// Por ejemplo, manejar clics en las barras

document.addEventListener('DOMContentLoaded', function() {
    // Improved menu toggling with smooth animation and keyboard support
    const bars = document.querySelectorAll('.menu-bar');
    bars.forEach(bar => {
        // get submenu by aria-controls or nextElementSibling
        const controls = bar.getAttribute('aria-controls');
        const submenu = controls ? document.getElementById(controls) : bar.nextElementSibling;
        if (!submenu) return;

        // mark bar as interactive for accessibility
        bar.setAttribute('role', 'button');
        bar.setAttribute('tabindex', '0');
        bar.setAttribute('aria-expanded', 'false');

        function open(){
            submenu.classList.add('open');
            bar.setAttribute('aria-expanded','true');
        }
        function close(){
            submenu.classList.remove('open');
            bar.setAttribute('aria-expanded','false');
        }
        function toggle(){
            if (submenu.classList.contains('open')) close(); else open();
        }

        bar.addEventListener('click', (e)=>{ toggle(); });
        bar.addEventListener('keydown', (e)=>{
            if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(); }
            if(e.key === 'Escape'){ close(); }
        });
    });
});
