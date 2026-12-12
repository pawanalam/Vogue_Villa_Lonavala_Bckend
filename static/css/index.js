
   // burger-----------------------------------------------------
    let navbar = document.querySelector(".navbar")
    let navbarhide = document.querySelector(".navbar-hide")
    let navitems = document.querySelector(".nav-items")

    let burger = document.getElementById("burger")
    burger.addEventListener("click", () => {
        navbar.classList.toggle("nav-height")
        navbarhide.classList.toggle("navbar-hide")
        navitems.classList.toggle("navbar-hide")

    })


    // our gallery-------------------------------------------------

    let galleryImg = document.querySelectorAll(".gallery-img")
    galleryImg.forEach((element) => {
        element.addEventListener("click", () => {
            let galleryHover = document.querySelector(".gallery-hover")
            galleryHover.style.display = "block"

            let imgChane = document.querySelector(".galler-hover-img")
            imgChane.src = element.getAttribute("src")

        })
    })

    let cut = document.querySelector(".cut")
    cut.addEventListener("click", () => {
        let galleryHover = document.querySelector(".gallery-hover")
        galleryHover.style.display = "none"

    })

    const imageList = document.querySelector(".gallery-item");
    const slideButtons = document.querySelectorAll(".slide-btn")

    //slide images according to the slde button click
    const initSlider = () => {
        slideButtons.forEach((button) => {
            button.addEventListener("click", () => {
                //"prev-slide" this id give to only first button next have empty for id
                const direction = button.id === "prev-slide" ? -1 : 1;
                const scrollAmount = imageList.clientWidth * direction;
                imageList.scrollBy({ left: scrollAmount, behavior: "smooth" })

            })
        })
    }
    window.addEventListener("load", initSlider)

    // contactUS ------------------------------------------------------

    let contactUsHover = document.querySelector(" .contactUs-hover-container")
    setTimeout(() => {

        contactUsHover.style.display = "block"

    }, 8000)

    let cutbtn = document.querySelector(".cutBtn")
    cutbtn.addEventListener("click", () => {
        contactUsHover.style.display = "none";

    });

    // BOOK HOVER 

    let bookhover= document.getElementsByClassName("book-hover");
    // console.log(bookhover);
    Array.from(bookhover).forEach(element =>{
        // console.log(element);
        element.addEventListener("click",()=>{
    
            let contactUsHover = document.querySelector(" .contactUs-hover-container")
        
                contactUsHover.style.display = "block";
        
        });
    })
    


