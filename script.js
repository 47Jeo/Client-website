function showMessage()
{
    alert("Email: cbonilla9800@gmail.com\nPhone: 555-100");
}

// displays a confirmation when the quote form is submitted.

function submitQuote()
{
    var name = document.getElementById("client-name").value;
    var date = document.getElementById("consultation-date").value;
    if (name === "" || date === "")
    {
        alert("Please fill in your name and select a consultation date.");
    } else{
        alert("Thank you, " + name + "! Your request has been received. We will contact you soon to confirm your consultation on " + date + ".");
    }
}

// jQuery initializes plugins and widgets, hope I did this right because this was way to confusing for me :p.

$(document).ready(function()
{

    if($("#services-accordion").length)
    {
        $("#services-accordion").accordion({
            heightStyle: "content",
            collapsible: true
        });
    }

    if($("#consultation-date").length)
    {
        $("#consultation-date").datepicker({
            minDate: 0,
            dateFormat: "mm/dd/yy",
            showAnim: "slideDown"
        });
    }

    if($("#gallery-tabs").length)
    {
        $("#gallery-tabs").tabs();
    }

});
