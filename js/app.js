var bookmarkName = document.getElementById("bookmarkName") ;
var bookmarkUrl = document.getElementById("bookmarkUrl") ;
var tableContent = document.getElementById("tableContent") ;
var storeSitesArr = [] ;
var inputsRegex = {
    name : /^\w{3,}(\s\w)*$/ ,
    url : /^(https:\/\/){1}(w{3}\.)\w+\.(com){1}/
}



if(localStorage.getItem("storeSitesArr") != null){
    storeSitesArr = JSON.parse(localStorage.getItem("storeSitesArr")) ;
    displaySitesDetails(storeSitesArr) ;
}

function addSiteDetails(){
    if(validateInputData(inputsRegex.name , bookmarkName) && validateInputData(inputsRegex.url , bookmarkUrl)){
        var sites ={
            name : bookmarkName.value , 
            url : bookmarkUrl.value
        }
    storeSitesArr.push(sites) ; 
    clearForm() ; 
    localStorage.setItem("storeSitesArr" , JSON.stringify(storeSitesArr)) ; 
    displaySitesDetails(storeSitesArr) ;
    }   else{
            alert("write a valid data plz !!!") ;
        }
}

function clearForm(){
    bookmarkName.value = "" ;
    bookmarkUrl.value = "" ;
}

function displaySitesDetails(arr){
    var productHtmlContent = "";
    for(var i = 0 ; i < arr.length ; i++){ 
        productHtmlContent = productHtmlContent + `<tr>
                            <td> ${arr[i].name} </td>
                            <td> ${arr[i].url} </td>
                            <td> <button onclick="visitSite(${i})" class="btn btn-visit text-light"> <i class="fa-solid fa-eye pe-2"> </i> Visit </button> </td>
                            <td> <button onclick="deleteRow(${i})" class="btn btn-delete text-light"> <i class="fa-solid fa-trash-can pe-2"> </i> Delete </button> </td>
                        </tr>`
    }
    tableContent.innerHTML = productHtmlContent ;
}

function deleteRow(rowIndex){
    storeSitesArr.splice(rowIndex , 1);
    displaySitesDetails(storeSitesArr);
    localStorage.setItem("storeSitesArr" , JSON.stringify(storeSitesArr)) ;
}

function visitSite(siteIndex){ 
    window.open(storeSitesArr[siteIndex].url , "_blank") ;
}

function validateInputData(inputRegex , inputElement){
    if(inputRegex.test(inputElement.value)){
        inputElement.classList.add("is-valid") ;
        inputElement.classList.remove("is-invalid") ;
        return true ;
    }else{
        inputElement.classList.add("is-invalid");
        inputElement.classList.remove("is-valid");
        return false ;
    }
}
 