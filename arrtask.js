var MyCards=[{   Image:"./farewell.jpg",
    Price:"1200",
    Brand:"Nike"
},
{   Image:"./farewell.jpg",
    Price:"1500",
    Brand:"Zudio"
},
{   Image:"./farewell.jpg",
    Price:"2000",
    Brand:"Adidas"
},
{   Image:"./farewell.jpg",
    Price:"4500",
    Brand:"Bata"
},
{   Image:"./farewell.jpg",
    Price:"3000",
    Brand:"sparx"
},
{   Image:"./farewell.jpg",
    Price:"3200",
    Brand:"Relaxo"
},
{   Image:"./farewell.jpg",
    Price:"1800",
    Brand:"Woodland"
},
{   Image:"./farewell.jpg",
    Price:"5000",
    Brand:"Red Cheif"
},
{   Image:"./farewell.jpg",
    Price:"7800",
    Brand:"Zudio"
},
{   Image:"./farewell.jpg",
    Price:"9800",
    Brand:"Relaxo"
}]

var container=document.getElementById("container-card")
var Cards=MyCards.map((ele)=>{
    return `
    <div class="card">
        <div class="image-section">
            <img src="${ele.Image}"/>
        </div>
        <div class="info-section">
            <div class="price">Price:${ele.Price}</div>
            <div class="brand">Brand:${ele.Brand}</div>
        </div>
    </div>`;
});
container.innerHTML = Cards.join("");

