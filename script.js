import {products} from './DATA.js'

const container = document.getElementById('container')
const openDrawer = document.getElementById('openDrawer')
const drawerShopping = document.getElementById('drawerShopping')
const drawerShopping2 = document.getElementById('drawerShopping2')
const targetElement = document.body

let isOpen = false
const basket = []

openDrawer.addEventListener('click',()=>{
    isOpen = !isOpen

    if(isOpen){
        drawerShopping.classList.add('opacity-100','translate-y-0')
        drawerShopping.classList.remove('opacity-0','-translate-y-full')
    }else{
        drawerShopping.classList.remove('opacity-100','translate-y-0')
        drawerShopping.classList.add('opacity-0','-translate-y-full')
    }

})


const userData ={
    
    email:"ehmedlituran12@gmail.com",
    address:"123 Tech Street, Silicon City, CA 90001",

}




const renderItems = () =>{
    
    products.forEach(product=>{
        const div = document.createElement('div')
        const img = document.createElement('img')
        const div2 = document.createElement('div')
        const h2 = document.createElement('h2')
        const h3 = document.createElement('h3')
        const h4 = document.createElement('h4')
        const div3 = document.createElement('div')
        const h5 = document.createElement('h5')
        const button = document.createElement('button')

        div.classList='md:size-[340px] w-full h-full bg-white/70 backdrop-blur-xl border border-red-300/40 rounded-xl shadow border-[4px] bg-red-200 0 mt-12 p-3 hover:-translate-y-2 transition-all duration-300 overflow-hidden';

        img.classList='w-full h-[160px] object-cover rounded-xl shadow-md';

        div2.classList='w-full h-[132px] flex flex-col p-2 justify-between';

        h3.classList='text-sm font-medium text-emerald-500 uppercase tracking-wide my-2'
    
        div3.classList='flex items-center justify-between text-zinc-500 text-sm'

        h2.classList='text-xl font-extrabold bg-gradient-to-r from-pink-500 to-red-600 bg-clip-text text-transparent'

        button.classList='w-full py-2 bg-red-300 text-xl font-bold text-white/60 bg-gradient-to-r from-pink-500 to-red-600 hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-300 mt-2 rounded-xl hover:bg-red-500 cursor-pointer '

        button.addEventListener('click',()=>{
            addedBasket(product)
        })

        
        
        h3.innerText = product.price+'$'
        h4.innerText = product.category
        h5.innerText = "stock :" + product.stock

        div3.append(h4,h5)
        button.innerText="Add To Basket"
        h2.innerText = product.name
        img.setAttribute('src',product.image)

        div2.append(h2,h3,div3,button)
        div.append(img,div2)

        container.append(div)
    })
}

const addedBasket =(product) =>{
    basket.push(product)

    const addToBasket = new CustomEvent("add:basket",{
        detail:{
            basket
        }
    })

    targetElement.dispatchEvent(addToBasket)
}

const renderTwoItems =(data)=>{
    drawerShopping2.innerHTML=''
    const total = data.map(item=>item.price).reduce((sum,price)=>{
        return sum + price
    })
    data.forEach(d=>{
        const div = document.createElement('div')
        const h2 = document.createElement('h2')
        const h3 = document.createElement('h3')

        const div2 =document.createElement('div')
        const div3 =document.createElement('div')
        const totalPrice = document.createElement('p')
        const emailID = document.createElement('h2')
        const addressID = document.createElement('h3')

        const button = document.createElement('button')

        button.classList='w-full py-2 bg-red-300   focus:bg-green-500  rounded-xl text-white font-bold cursor-pointer hover:bg-red-500'
        button.innerText='Completed'

        button.addEventListener('click',()=>{
            alert('sifariş uğurla tamamlandı')
            basket.length = 0
            renderTwoItems(basket)
        })

        div.classList='w-full h-9 p-2  flex justify-between gap-2'
        div2.classList='fixed mt-20 bottom-0 p-1 w-full h-[100px] rounded-b-xl flex flex-col overflow-hidden z-10 bg-white'
        emailID.classList='text-sm text-zinc-500'
        addressID.classList='text-sm text-zinc-500'

        div3.classList='w-full flex justify-between items-center'
        totalPrice.classList.add('text-red-500')
        h2.innerText = d.name
        h3.innerText = d.price+"$"

        totalPrice.innerText ="Total : "+ total.toFixed(2)+"$"

        emailID.innerText = "Email : " + userData.email
        addressID.innerText = "Address : " + userData.address
        div3.append(emailID,totalPrice)
        div2.append(div3, addressID,button)
        div2.append(button)

        div.append(h2,h3)
        drawerShopping2.append(div, div2)
    })
   
}

targetElement.addEventListener('add:basket',(e)=>{
    renderTwoItems(e.detail.basket)
})

renderItems()