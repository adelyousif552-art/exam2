var nav_btn=document.getElementById('nav_btn')
var nav=document.querySelector('.navbar')
var data=document.getElementById('data')
var btn_search=document.getElementById('btn_search')
var btn_cat=document.getElementById('btn_cat')
var see=document.getElementById('see')
var se_letter
var home=document.getElementById('hm')
var allbuttons=document.querySelectorAll('.nav-link')
var offcanvas=document.getElementById('offcanvasNavbar')
var ing=document.getElementById('ing')
var contact=document.getElementById('contact')
nav_btn.addEventListener('click',function(){
  // for(i=0;i<allbuttons.length;i++){
  //   allbuttons[i].classList.add('animate__animated animate__backInUp')
  // }
  if(nav.classList.contains('tr2')){
    nav_btn.innerHTML=`<i class="fa-solid fa-xmark text-black icon"></i>`
    nav.classList.replace('tr2','tr')

  }else if(nav.classList.contains('tr')){
    nav_btn.innerHTML=`<span class="navbar-toggler-icon "></span>`
    nav.classList.replace('tr','tr2')
  }
  else{
    nav_btn.innerHTML=`<i class="fa-solid fa-xmark text-black icon"></i>`
    nav.classList.add('tr')
  }
  
  
 

 
})

var se_name
var cat_name
function details(){
  var inner2=document.querySelectorAll('.inner')
    for(var i=0;i<inner2.length;i++){
      inner2[i].addEventListener('click',async function(e){
        var id=e.currentTarget.getAttribute('id')
         var resp1=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    var result3= await resp1.json()
    var all_ing=result3.meals
    console.log(all_ing);
    

        data.innerHTML=`<div class="col-md-4">
        <div class="inner text-white">
          <img src=${all_ing[0].strMealThumb} class="w-100" alt="">
          <h2>${all_ing[0].strMeal}</h2>
        </div>
      </div>
       <div class="col-md-8">
        <div class="inner text-white">
         <h4>instructions</h4>
         <p>${all_ing[0].strInstructions}</p>
         <h4>Area : ${all_ing[0].strArea}</h4>
         <h4>Category : ${all_ing[0].strCategory}</h4>
         <h4>recipes : </h4>
         <div class="recipes text-black d-flex flex-wrap column-gap-2" id='recipe'>
         


         </div>
         <h4>tags:</h4>
         <div id='str_tags'></div>

         

         <button id='source' class="btn btn-warning">source</button>
         <button id='youtube' class="btn btn-danger">youtube</button>


        </div>
      </div>`
      var youtube=document.getElementById('youtube')
      var source=document.getElementById('source')
      youtube.addEventListener('click',function(){
        window.open(`${all_ing[0].strYoutube}`,'_blank')
      })
      source.addEventListener('click',function(){
        window.open(`${all_ing[0].strSource}`,'_blank')
      })
      var recipe=document.getElementById('recipe')
      var str_tags=document.getElementById('str_tags')
      if(all_ing.strTags!=null){
        str_tags.innerHTML=`<h5 class="in">${all_ing[0].strTags}</h5>`
      }
      for(var h=1;h<20;h++){
       
        if(all_ing[0][`strIngredient${h}`]!=''){
          recipe.innerHTML+=`<h5 class="in">${all_ing[0][`strMeasure${h}`] +all_ing[0][`strIngredient${h}`]}</h5>`
        }

      }
      
      
      })
    }
}
// for(var i=0;i<allbuttons.length;i++){
//     allbuttons[i].addEventListener('click',function(){
//         nav.classList.replace('tr','tr2')
        
//         allbuttons[i].set

// nav_btn.innerHTML=`<span class="navbar-toggler-icon "></span>`



//     })
// }


async function getmeal(){
    var response=await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
    var result=await response.json()
    var allmeals=await result.meals
    var cartona=''
    for(var i=0;i<allmeals.length;i++){
        cartona+=` <div class="col-md-3">
                <div class="inner position-relative overflow-hidden" id='${allmeals[i].idMeal}'>
                    <img src="${allmeals[i].strMealThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content d-flex align-items-center h-100">
                        <h3 class="fw-bold">${allmeals[i].strMeal}</h3>

                      </div>
                    </div>
                </div>
            </div>`
    }
    data.innerHTML=cartona
    details()
    

}
var search_data=document.getElementById('search_data')
 getmeal()
 btn_search.addEventListener('click',function(){
    search_data.innerHTML=`
  
    
     <div class="container">
      <div class="row">
        <div class="col-md-6">
          <div class="inner">
            <input id="se_name" type="text" name="name" placeholder="search by name" class="form-control ">
          </div>
        </div>
         <div class="col-md-6">
          <div class="inner">
            <input id="se_letter" type="text" name="letter" placeholder="search by first letter" class="form-control "> 
          </div>
        </div>
      </div>
    </div>

  

   `
   data.innerHTML=''
   data = document.getElementById('data');
   se_letter=document.getElementById('se_letter')
   se_letter.addEventListener('input',searchbyletter)
            se_name=document.getElementById('se_name')
            se_name.addEventListener('input',searchbyname)
 })


 async function searchbyname(){
    
    
    var response=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${se_name.value}`)
    var result=await response.json()
    console.log(result);
    
    var allmeals=await result.meals
    
    
    var cartona=''
    for(var i=0;i<allmeals.length;i++){
        if(allmeals[i].strMeal.toLowerCase().includes(se_name.value.toLowerCase())){
            console.log('yes');
            
              cartona+=` <div class="col-md-3">
                <div class="inner position-relative overflow-hidden"  id='${allmeals[i].idMeal}'>
                    <img src="${allmeals[i].strMealThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content d-flex align-items-center h-100">
                        <h3 class="fw-bold">${allmeals[i].strMeal}</h3>

                      </div>
                    </div>
                </div>
            </div>`

        }
    }
   
    
    
    data.innerHTML=cartona
    details()
     
    
 }
 async function searchbyletter() {

     
    var response=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${se_letter.value}`)
    var result=await response.json()
    var allmeals=await result.meals
    if(allmeals!=null){
         var cartona=''
    for(var i=0;i<allmeals.length;i++){
        if(allmeals[i].strMeal.toLowerCase().includes(se_letter.value.toLowerCase())){
            console.log('yes');
            
              cartona+=` <div class="col-md-3">
                <div class="inner position-relative overflow-hidden"  id='${allmeals[i].idMeal}'>
                    <img src="${allmeals[i].strMealThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content d-flex align-items-center h-100">
                        <h3 class="fw-bold">${allmeals[i].strMeal}</h3>

                      </div>
                    </div>
                </div>
            </div>`

        }
    }
    }else{
        console.log('null');
        
    }
   
    
    
    data.innerHTML=cartona
    details()
     
    

 }
 async function categories(){
  search_data.innerHTML=''
  
     var response=await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    var result=await response.json()
    var allcat=await result.categories
     if(allcat!=null){
         var cartona=''
    for(var i=0;i<allcat.length;i++){
       
            
              cartona+=` <div class="col-md-3">
                <div class="inner position-relative overflow-hidden" data_cat='${allcat[i].strCategory}'>
                    <img src="${allcat[i].strCategoryThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content_cat  h-100 text-center">
                        <h2 class="fw-bold">${allcat[i].strCategory}</h2>
                        <p>${allcat[i].strCategoryDescription}</p>

                      </div>
                    </div>
                </div>
            </div>`

        
    }
   
    }else{
        console.log('null');
        
    }
    
   
    
    
    data.innerHTML=cartona
    
    
      cat_name=document.querySelectorAll('.inner')
      var box=''
    for(var i=0;i<cat_name.length;i++){
       
  cat_name[i].addEventListener('click',async function(e){
   
    
    
    var cat_nam=e.currentTarget.getAttribute('data_cat')
    
    
    
    
    
    
    var resp=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat_nam}`)
    var re=await resp.json()
    var meal=re.meals
    for(var j=0;j<meal.length;j++){
      box+=`<div class="col-md-3">
                <div class="inner position-relative overflow-hidden"  id='${meal[j].idMeal}'>
                    <img src="${meal[j].strMealThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content_cat  h-100 text-center">
                        <h2 class="fw-bold">${meal[j].strMeal}</h2>
                        <p></p>

                      </div>
                    </div>
                </div>
            </div>`
    }
    data.innerHTML=box
    details()
    
  })
 }
 
   
     
    
    
    

 }

 
 btn_cat.addEventListener('click',categories)
 btn_area=document.getElementById('btn_area')
 
 btn_area.addEventListener('click',async function(){
  search_data.innerHTML=''
  var res=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
  var result= await res.json()
  var mealss=result.meals
  console.log(mealss);
  
  var cartona=''
  for(var i=0;i<mealss.length;i++){
cartona+=`<div class="col-md-3">
                <div class="inner  areas text-center " area_name='${mealss[i].strArea}'>
                   
                        <h2 class="fw-bold text-white   ">${mealss[i].strArea}</h2>
                        
                </div>
            </div>`
  }
  data.innerHTML=cartona
  var area=document.querySelectorAll('.areas')
 for(var i=0;i<area.length;i++){
   area[i].addEventListener('click',async function(e){
    var response=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${e.currentTarget.getAttribute('area_name')}`)
    var result= await response.json()
    var allmeal_area=result.meals
    var box=''
    for(var j=0;j<allmeal_area.length;j++){
      box+=`<div class="col-md-3">
                <div class="inner position-relative overflow-hidden"  id='${allmeal_area[j].idMeal}'>
                    <img src="${allmeal_area[j].strMealThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content_cat d-flex justify-content-center align-items-center  h-100 text-center">
                        <h2 class="fw-bold">${allmeal_area[j].strMeal}</h2>
                        <p></p>

                      </div>
                    </div>
                </div>
            </div>`

    }
    data.innerHTML=box
    details()
 })

    
}
 })

 ing.addEventListener('click',async function(){
  search_data.innerHTML=''
  var response=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    var result= await response.json()
    var allmeal_ing=result.meals
    var cartona=''
  for(var i=0;i<20;i++){
    cartona+=`<div class="col-md-3">
                <div class="inner position-relative text-center overflow-hidden ing " ing_name='${allmeal_ing[i].strIngredient}'>
                    
                    
                      
                        <h2 class="fw-bold text-white">${allmeal_ing[i].strIngredient}</h2>
                        <p class='text-white'>${allmeal_ing[i].strDescription.slice(0,150)}</p>

                     
                    
                </div>
            </div>`

  }
  data.innerHTML=cartona
  var ing=document.querySelectorAll('.ing')
  for(var i=0;i<ing.length;i++){
    ing[i].addEventListener('click',async function(e){
       var resp=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${e.currentTarget.getAttribute('ing_name')}`)
    var result2= await resp.json()
    var allmeals=result2.meals
    console.log(allmeals);
    
    var box=''
    for(var j=0;j<allmeals.length;j++){
      
      
      box+=`<div class="col-md-3">
                <div class="inner position-relative overflow-hidden " id='${allmeals[j].idMeal}'>
                    <img src="${allmeals[j].strMealThumb}"class='w-100' alt="">
                    <div class="layer">
                      <div class="layer_content_cat  h-100 text-center">
                        <h2 class="fw-bold">${allmeals[j].strMeal}</h2>
                        <p></p>
                        </div>
                        </div>

                      </div>
                    </div>
                `

    }
    data.innerHTML=box
    var inner2=document.querySelectorAll('.inner')
    for(var i=0;i<inner2.length;i++){
      inner2[i].addEventListener('click',async function(e){
        var id=e.currentTarget.getAttribute('id')
         var resp1=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    var result3= await resp1.json()
    var all_ing=result3.meals
    console.log(all_ing);
    

        data.innerHTML=`<div class="col-md-4">
        <div class="inner text-white">
          <img src=${all_ing[0].strMealThumb} class="w-100" alt="">
          <h2>${all_ing[0].strMeal}</h2>
        </div>
      </div>
       <div class="col-md-8">
        <div class="inner text-white">
         <h4>instructions</h4>
         <p>${all_ing[0].strInstructions}</p>
         <h4>Area:${all_ing[0].strArea}</h4>
         <h4>Category:${all_ing[0].strCategory}</h4>
         <h4>recipes</h4>
         <div class="recipes d-flex flex-wrap column-gap-2" id='recipe'>
         


         </div>
         <h4>tags:</h4>
         <div id='str_tags'></div>

         

         <button id='source' class="btn btn-warning">source</button>
         <button id='youtube' class="btn btn-danger">youtube</button>


        </div>
      </div>`
      var youtube=document.getElementById('youtube')
      var source=document.getElementById('source')
      youtube.addEventListener('click',function(){
        window.open(`${all_ing[0].strYoutube}`,'_blank')
      })
      source.addEventListener('click',function(){
        window.open(`${all_ing[0].strSource}`,'_blank')
      })
      var recipe=document.getElementById('recipe')
      var str_tags=document.getElementById('str_tags')
      if(all_ing.strTags!=null){
        str_tags.innerHTML=`<h5 class="in">${all_ing[0].strTags}</h5>`
      }
      for(var h=0;h<20;h++){
       
        if(all_ing[0][`strIngredient${h}`]!=''){
          recipe.innerHTML+=`<h5 class="in">${all_ing[0][`strIngredient${h}`]}</h5>`
        }
      }
      
      })
    }
    })
  }
 })
 contact.addEventListener('click',function(){
  search_data.innerHTML=''
  data.innerHTML=` <div class="col-md-6">
        <input id='input_name'  type="text" name="name" placeholder="Enter Your Name" class="form-control">
        <p id='nam' class='alert alert-danger d-none'>wrong</p>
        <p id='nam2' class='alert alert-success d-none'>good</p>
      </div>
      <div class="col-md-6">
        <input id='input_email' type="text" name="email" placeholder="Enter Your Email" class="form-control">
         <p id='ema' class='alert alert-danger d-none'>wrong</p>
         <p id='ema2' class='alert alert-success d-none'>good</p>
      </div>
      <div class="col-md-6">
        <input id='input_phone' type="text" name="phone" placeholder="Enter Your Phone" class="form-control">
         <p id='pho' class='alert alert-danger d-none'>wrong</p>
         <p id='pho2' class='alert alert-success d-none'>good</p>
      </div>
      <div class="col-md-6">
        <input id='input_age' type="number" name="age" placeholder="Enter Your Age" class="form-control">
        
       <p id='age' class='alert alert-danger d-none'>wrong</p>
         <p id='age2' class='alert alert-success d-none'>good</p>
      </div>
      <div class="col-md-6">
        <input id='input_pass' type="text" name="pass" placeholder="Password" class="form-control">
        <p id='pass' class='alert alert-danger d-none'>wrong</p>
         <p id='pass2' class='alert alert-success d-none'>good</p>
        
         
      </div>
      <div class="col-md-6">
        <input id='input_repass' type="text" name="repass" placeholder="Repassword" class="form-control">
        <p id='repass' class='alert alert-danger d-none'>wrong</p>
         <p id='repass2' class='alert alert-success d-none'>good</p>
      </div>
      <div class="col-md-12 text-center">
        <button id='sub_btn' class="btn btn-danger" >Submit</button>
      </div>`
      var input_name=document.getElementById('input_name')
      var input_email=document.getElementById('input_email')
      var input_phone=document.getElementById('input_phone')
      var input_age=document.getElementById('input_age')
      var input_pass=document.getElementById('input_pass')
      var input_repass=document.getElementById('input_repass')
     
      
      function regexname(){
  var regex=/^[a-z0-9_-]{3,15}$/
  if(!regex.test(input_name.value)){
    nam.classList.remove('d-none')
    nam2.classList.add('d-none')
    return false



  }else{
    nam.classList.add('d-none')
    nam2.classList.remove('d-none')
    return true
  }
      

 }
 input_name.addEventListener('input',regexname)
  function regexemail(){
  var regex=/[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/
  if(!regex.test(input_email.value)){
    ema.classList.remove('d-none')
    ema2.classList.add('d-none')
    return false



  }else{
    ema.classList.add('d-none')
    ema2.classList.remove('d-none')
    return true
  }
  

 }
 input_email.addEventListener('input',function(){
  regexemail()
 })
 function regexphone(){
  var regex=/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/
  if(!regex.test(input_phone.value)){
    pho.classList.remove('d-none')
    pho2.classList.add('d-none')
    return false



  }else{
    pho.classList.add('d-none')
    pho2.classList.remove('d-none')
    return true
  }
 }
 input_phone.addEventListener('input',regexphone)
 function regexpass(){
  var regex=/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
  if(!regex.test(input_pass.value)){
    pass.classList.remove('d-none')
    pass2.classList.add('d-none')
    return false



  }else{
    pass.classList.add('d-none')
    pass2.classList.remove('d-none')
    return true
  }

 }
 input_pass.addEventListener('input',regexpass)
 function regexage(){
  var regex=/^(1[8-9]|[2-9]\d|\d{3,})$/
  if(!regex.test(input_age.value)){
    age.classList.remove('d-none')
    age2.classList.add('d-none')
    return false



  }else{
    age.classList.add('d-none')
    age2.classList.remove('d-none')
    return true
  }

 }
 input_age.addEventListener('input',regexage)
 function regexrepass(){
  input_repass.addEventListener('input',function(){
  if(input_pass.value==input_repass.value){
     repass.classList.add('d-none')
    repass2.classList.remove('d-none')
    return true

  }else{
     repass.classList.remove('d-none')
    repass2.classList.add('d-none')
    return false
  }


 })
 
 }
 regexrepass()
 var sub_btn=document.getElementById('sub_btn')
 
 



 
 })
 
 


 





 
 
 
 



    



