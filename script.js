//Mode sombre 
const boutonTheme=
document.getElementById("themebtn");
boutonTheme.addEventListener("click",()=>{document.body.classList.toggle("sombre");
    if(document.body.classList.contains("sombre")){
        boutonTheme.textContent="clair";
    }else{
        boutonTheme.textContent="sombre";
    }
});
