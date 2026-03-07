let count = 0;

const  likebutton = document.getElementById("likeBtn");
const  likeCount = document.getElementById("likeCount");

likebutton.addEventListener("click" , () => {
    count++;
   likeCount.innerText = count;
});



