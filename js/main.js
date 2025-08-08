let all_inputs_in_app = document.querySelectorAll('input') 
//--------------------spec case in app---------------------
let product_name=document.getElementById('product_name')
let product_category=document.getElementById('product_category')
let cost_inputs=document.querySelectorAll('#cost_inputs input')
//let cost=document.getElementById('cost')
//let tax=document.getElementById('tax')
//let profit=discount.getElementById('discount')
//let sale_cost=document.getElementById('sale_cost')
//let net_profit=document.getElementById('net_profit')
let image_URL=document.getElementById('image_URL')
let added_count=document.getElementById('added_count')


let actions=document.getElementById('actions')
let productcount=document.getElementById('productcount')
let empty_product=document.getElementById('empty_product')
let tbody=document.getElementById('tbody')
let delete_all_btn=document.getElementById('delete_all_btn')


let add_product_btn=document.getElementById('add_product_btn')
let reset_product_btn=document.getElementById('reset_product_btn')

let layout = document.getElementById('layout')

let global_id
let mode ='create'


let check_empty_data=()=>{
if(tbody.childElementCount == 0 || localStorage.local_all_products==null){
    actions.classList.add('none')
    tbody.parentElement.classList.add('none')
    empty_product.classList.remove('none')
}else{
    actions.classList.remove('none')
    tbody.parentElement.classList.remove('none')    
    empty_product.classList.add('none')

}
}
//bring back the local to array
let all_product_array;
if(localStorage.local_all_products !=null){
    check_empty_data()
    all_product_array=JSON.parse(localStorage.local_all_products)
}else{
//create an array to push into
    all_product_array=[]
}

//calac product cost
let product_cost=()=>{
    let cost=cost_inputs[0].value;
    let tax=cost_inputs[1].value;
    let profit=cost_inputs[2].value;
    let discount=cost_inputs[3].value;
    //reda only
    let sale_cost=cost_inputs[4].value;
    let net_profit=cost_inputs[5].value;


    let tax_cost= +cost *(+tax / 100)
    let cost_after_tax= +tax_cost + +cost
    let sale_after_profit= +cost_after_tax + +profit
    let discount_cost= +sale_after_profit *(+discount /100)
    let netcost= +sale_after_profit - discount_cost
    cost_inputs[4].value=Math.ceil(+sale_after_profit - discount_cost) 
    cost_inputs[5].value=Math.ceil(+netcost -cost) 
    console.log(sale_after_profit)
}
for(let i = 0;i<cost_inputs.length;i++ ){
    cost_inputs[i].addEventListener('keyup',product_cost)
}
//let ckeck empty data

check_empty_data()

//reset all inputs
let reset_inputs=()=>{

    if(mode=='update'){
        add_product_btn.innerHTML="add your product"
        add_product_btn.replace=('btn-warning','btn-info')    
        reset_product_btn.innerHTML="reset"
    }
    for(i=0 ; i<all_inputs_in_app.length ; i++){
        all_inputs_in_app[i].value=''
    }        


}
reset_product_btn.addEventListener('click',reset_inputs)
//add product by using object
let create_product_object=()=>{
    let new_product={
    name:product_name.value,
    category:product_category.value,
    cost:cost_inputs[0].value,
    tax:cost_inputs[1].value,
    profit:cost_inputs[2].value,
    discount:cost_inputs[3].value,
    sale_cost:cost_inputs[4].value,
    net_profit:cost_inputs[5].value, 
    image:image_URL.value,
    added_count:added_count.value
    }
  
    //update mode
    if(mode=='create'){

    //added count times
    if(new_product.added_count<=0){
        all_product_array.push(new_product)
    }else{
        for(let i =0 ; i<new_product.added_count;i++)
        all_product_array.push(new_product)

    }}else{
        all_product_array[global_id]=new_product//replace data
        mode='create'
        productcount.classList.add('none')
        add_product_btn.innerHTML="add your product"
        add_product_btn.replace=('btn-warning','btn-info')    
        reset_product_btn.innerHTML="reset"
        added_count.classList.remove('none')
    }


    //push data into array
                // all_product_array.push(new_product)
       //create localstorage
       localStorage.setItem('local_all_products',JSON.stringify(all_product_array))

       // console.log(all_product_array);
    show_data()
    check_empty_data()
    reset_inputs()
}

//shoeing data
let show_data=()=>{
    productcount.innerHTML=all_product_array.length
    check_empty_data()

    let tablerow=""
    for(let i =0;i<all_product_array.length;i++){
        tablerow+=`
        <tr>
        <td>${i+1}</td>
        <td>${all_product_array[i].name}</td>
        <td>${all_product_array[i].category}</td>
        <td><i onclick='show_modal_data(${i})' class="fa-solid fa-eye text-info"></i></td>
        <td><i onclick='update_one_item(${i})' class="fa-solid fa-pen-to-square text-warning"></i></td>
        <td><i onclick='delete_one_item(${i})' class="fa-solid fa-trash text-danger"></i></td>
        </tr>
        `
    }
    tbody.innerHTML=tablerow
}
show_data()


add_product_btn.addEventListener('click',create_product_object)

let show_modal_data=(index)=>{
layout.classList.remove('none')
layout.innerHTML=`
       <div class="modal show d-block" tabindex="-1">
          <div class="modal-dialog modal-dialog-centered">
              <div class="modal-content">
                  <div class="modal-header">
                      <h5 class="modal-title">Modal title</h5>
                      <button type="button" class="btn-close" onclick="layout.classList.add('none')" aria-label="Close"></button>
                  </div>
                  <div class="modal-body">
                      <img src='${all_product_array[index].image}' width='120'>
                      <hr><h4>name:${all_product_array[index].name}</h4>
                      <hr><h4>category:${all_product_array[index].category}</h4>
                      <hr><h4>cost:${all_product_array[index].cost}</h4>

                  </div>
                  <div class="modal-footer">
                      <button type="button" onclick="layout.classList.add('none')"  class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                  </div>
              </div>
          </div>
      </div>`
}


//delete all product from localmstorage and array 
let clear_all=()=>{
    if(confirm("R U Sure?!!")){
    all_product_array.splice(0)
    localStorage.removeItem('local_all_products')
    show_data()      
    check_empty_data()
    }

}
delete_all_btn.addEventListener('click',clear_all)
//delete_one_item
let delete_one_item=(index)=>{
    all_product_array.splice(index,1)
    localStorage.local_all_products=JSON.stringify(all_product_array)
    if(JSON.parse(localStorage.local_all_products).length==0){//
        localStorage.removeItem('local_all_product')//
    }
    if(all_product_array.length===0){//not perfect
        alert('uuuu')
}
    check_empty_data()
    show_data()
}

//update
let update_one_item=(index)=>{
    global_id=index
    mode='update'
    product_name.value= all_product_array[index].name
    product_category.value= all_product_array[index].category
    cost_inputs[0].value= all_product_array[index].cost
    cost_inputs[1].value= all_product_array[index].tax
    cost_inputs[2].value= all_product_array[index].profit
    cost_inputs[3].value= all_product_array[index].discount
    cost_inputs[4].value= all_product_array[index].sale_cost
    cost_inputs[5].value= all_product_array[index].net_profit
    image_URL.value= all_product_array[index].net_profit
    
    add_product_btn.innerHTML="up date product"
    add_product_btn.replace=('btn-info','btn-warning')    
    reset_product_btn.innerHTML="cancel"
    added_count.classList.add('none')
}

