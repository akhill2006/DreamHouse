function showMessage(){

    const element = document.getElementById("navii");
    if (element) {
        element.scrollIntoView({behavior:"smooth"});
    }
}
function Listing(){
    const element1 = document.getElementById("Property");
    if (element1) {
        element1.scrollIntoView({behavior:"smooth"});
    }
}
function Service(){
    document.getElementById("Service").scrollIntoView({behavior:"smooth"});
}
function Buliding(){
    document.getElementById("Buliding").scrollIntoView({behavior:"smooth"});
}

$(document).ready(function(){
    $('.btn-col').click(function(){
        $(this).closest('.target-box').animate({left:'285px'},500);
    });
});
$(document).ready(function(){
    $('.btn-col').dblclick(function(){
        window.alert("It is already sold")
    });
});
$(document).ready(function(){
    $('.More-read').click(function(){
        window.alert("Your in perfect Place to selecting Your House")
    });
});
$(document).ready(function(){
    $('.ser-para1').click(function(){
        window.alert("You can select what you want")
    });
});