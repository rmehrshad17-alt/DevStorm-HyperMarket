export function MainSlider(props){
    return `
    <div id="holder">
      <div id="slider">
        <div id="gallery" style="width: ${props.length * 100}%">
            
              ${props
                .map(
                  (x) => `
                  
                   <div class="banners" style="width: ${100 / props.length}%">
                      <img src="/src/assets//Images/banners/${x.image}" alt="${x.title}">
                   </div>
                  
              `,
                )
                .join("")}
           
         </div>
  
        <div id="rightBtn"></div>
        <div id="leftBtn"></div>
  
        <div class="dot-holder">  
              ${props
                .map(
                  (x, i) => `
                  <button class="dots ${i === 0 ? "active" : ""}" data-index="${i}"></button>
              `,
                )
                .join("")}
              
        </div>
      </div>   
      </div>
  `;
  }
  
  export function useMainSliderEffects() {
    const dots = document.querySelectorAll(".dots");
  
    const rightBtn = document.getElementById("rightBtn")
    const leftBtn = document.getElementById("leftBtn")

    const gallery = document.getElementById("gallery")

    let index = 0;
    let slideCount = dots.length;
    let intervalId = null;

    if (slideCount === 0) return
  
    function updateUI() {
      gallery.style.left = `${index * 100}%`;
      changeTab(index);
    }
  
    function play() {
      clearInterval(intervalId);
      if (slideCount < 2) return
      intervalId = setInterval(function () {
        index = (index + 1) % slideCount;
        updateUI();
      }, 3000);
    }
  
    rightBtn.addEventListener("click", () => {
        index = (index - 1 + slideCount) % slideCount;
      updateUI();
      play();
    });
  
    leftBtn.addEventListener("click", () => {
        index = (index + 1) % slideCount;
      updateUI();
      play();
    });
  
    function changeTab(i) {
      for (let dot of dots) {
        dot.classList.remove("active");
      }
      dots[i].classList.add("active");
    }
  
    document.querySelector('.dot-holder').addEventListener('click',(e)=>{
      if(e.target.classList.contains("dots")){
          index = parseInt(e.target.getAttribute("data-index"));
          updateUI();
          play();
      }
    });
  
    updateUI()
    play();
  }
  