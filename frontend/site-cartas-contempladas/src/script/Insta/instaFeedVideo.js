const campos = "media_type,media_url,permalink";
const limite = 20;
const token = "IGQWRNQ0ZAhODRLRFVWWHlWRDktTmdxT0hPOU9wb1puVjdtbld2bmpfZAmpoQWNyVVdJTmZAmUHZADRHpFWThrT21IYllIMUVsbVlyS1BYVm1Ka3psOVlST1Y4eWt0R0xNdmROV01pSnRkc1B1a3o0VXlkcjMwRFBKc2sZD"
const baseURL = `https://graph.instagram.com/me/media?fields=${campos}&access_token=${token}&limit=${limite}`;
const executef = () =>{
    $('.owl-carousel').owlCarousel({
        loop:true,
        margin:10,
        responsiveClass:true,
        responsive:{
            0:{
                items:1,
                nav:true
            },
            600:{
                items:3,
                nav:false
            },
            1000:{
                items:5,
                nav:true,
                loop:false
            }
        }
    })
}


fetch(baseURL)
    .then(response => response.json())
    .then((data) => {
        const container = document.querySelector(".containerVideoInsta");
        data.data.forEach((item) => {
            const mediaType = item.media_type; // Corrigido para media_type
            const mediaUrl = item.media_url; // Mantido como media_url
            const urlPermalink = item.permalink; // Mantido como permalink

            if (mediaType === "VIDEO") { // Se for vídeo
                const divInsta = document.createElement("div");
                container.appendChild(divInsta);
                const linkAnchor = document.createElement("a");
                linkAnchor.href = urlPermalink;
                linkAnchor.target = "_blank";
                linkAnchor.classList.add("containerA");
                divInsta.appendChild(linkAnchor);
                const videoElement = document.createElement("video");
                videoElement.src = mediaUrl;
                videoElement.controls = true; // Adiciona controles de vídeo
                videoElement.classList.add("container-video");
                linkAnchor.appendChild(videoElement);
            }
        });
        executef();
    }).catch((error) => console.log(error)); 

