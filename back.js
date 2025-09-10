

 var ruta = "https://truckocasion.com";
//var ruta = "https://truckocasion.com/truck2";
//var ruta="http://localhost/mio";


var codigocliente = "300";   //***********************************




$(document).ready(function(){

//EstadoCliente(codigocliente); //comprueba el estado del cliente


  $( "<p>Cliente: "+ codigocliente +  "</p>" ).insertAfter( "#codigo" );



//*******************  AUTO************************
       $("#marque").change(function(){
                WebActual();
        });



//*******************  europa ************************
       $("#europa").click(function(){
       
                showmodulo("module/europa.js");

         });



//*******************  autoline ************************

        $("#autoline").click(function(){
            showmodulo("module/autoline.js");

        });



//*******************  truckscout24 ************************

        $("#truckscout").click(function(){
           showmodulo("module/truckscout24.js");

        });


//*******************  tradus ************************

        $("#tradus").click(function(){
          showmodulo("module/tradus.js");

        });



//*******************  milanuncios ************************


        $("#milanuncios").click(function(){
            showmodulo("module/milanuncios.js");

        });


//*******************añade camion **********************


 $("#add").click(function(){
     // window.open("http://www.radit.org/bocetos/truck/html/FormAddVehiculo.php", '_blank');
       window.open(ruta + "/truck/html/FormAddVehiculo.html?num="+ codigocliente, '_blank');
    //   window.open(ruta + "/truck/html/FormAddVehiculo.html?num="+ codigocliente, "_blank", "toolbar=yes,scrollbars=yes,fullscreen=yes");

 });

//*******************  borrar camion ************************

        $("#delete").click(function(){
        $("#confirm").width(30);


     //   if(!confirm("¿Desea Borrar el vehiculo?")){

        //      return;
      //    }

    var codigo = document.getElementById('marque').value;
   // var cliente = document.getElementById('cliente').value;

    var cliente = codigocliente;


$.ajax({
        type: "POST",
           url: ruta + "/truck/scr/remove.php",

       //dataType: 'json',
        data: {
               codigo,
               cliente

        },

           success : function(data){

           // alert(data);
           $('#marque')[0].options.length = 0; // borrar el combo
            showselect('todos');  //llena el combo

           }


      });



});



/////////////  chrome://flags/#enable-panels  //////////////////////
         $("#negro").click(function(){

              chrome.windows.create({
                  url:"popup.html",
                  type:"panel",
                  top:100,
                  width:200,
                  height:900
              });





         });


//****************SELECCIONAR CARROCERIA*************************************************
         $("#carroceria").change(function(){
                 showselect();

         });

 //****************SELECCIONAR cliente*************************************************
                  $("#cliente").change(function(){
                       showselect();


                });




});


// llena el select//////////////////////////////////////////////////////
function showselect() {

  $('#marque')[0].options.length = 0; // borrar el CONTENIDO ANterior combo

$('#marque').append($('<option>', {
                                value: '---',
                                text : '---'
                            }));




var carroceria = $("#carroceria").val();
var cliente = $("#cliente").val();
codigocliente=cliente;
//var cliente = codigocliente;



	$.ajax({
        type: "POST",
      //  url: "http://localhost/mio/ext/base.php",
         url: ruta + "/truck/scr/base.php",

       //dataType: 'json',
        data: {
                carroceria,
                cliente

              },

           beforeSend: function () {
                      //$('*').css('cursor', 'progress');
                      $('select').css( 'cursor', 'url(image/loader.gif), auto' );
                },


           success : function(data){

                     $.each(JSON.parse(data), function(idx, obj) {
	                    // alert(idx);

                         $('#marque').append($('<option>', {
                                value: obj.codigo,
                                text : obj.codigo
                            }));


                      });


           },


           complete: function(){

               $('select').css('cursor', 'default');


           }


    });//////////////////

}



//******************************************************************************

function showmodulo(modulo) {

var codigo = document.getElementById('marque').value;
var cliente = document.getElementById('cliente').value;
//var cliente = codigocliente;

$.ajax({
        type: "POST",
          url: ruta + "/truck/scr/buscarvehiculo.php",
         // url: "http://localhost/mio/ext/buscarvehiculo.php",
        data: {

               codigo,
               cliente
            },

        success : function(data){

           //alert(data);
         var obj = JSON.parse(data);



//*********************** mensage *******************************
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
           chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      files: [modulo]
      }, function(){
        chrome.tabs.sendMessage(tabs[0].id,{
            codigo: obj
        });

     });

   });

//**********************************************


   },


    });


 }




 //////////////////////////////////////////////////////////

function EstadoCliente(cliente){


$.ajax({
        type: "POST",
        url: ruta + "/truck/scr/cliente.php",
        data: {cliente },

           beforeSend: function () { },


           success : function(data){
                var obj = JSON.parse(data);
                     
                                // alert(obj.estado);

                      if(obj.estado != '1'){
                       // alert(obj.estado);
                        $('#marque')[0].options.length = 0; // borrar el CONTENIDO ANterior combo

                        alert('Problemas con la licencia');
                        window.close(); // close the Chrome ext

                         $('#marque').append($('<option>', {
                                value: 'null',
                                text : 'Problemas con la licencia'
                            }));

                             return 0;
                       }

                  
                },


           complete: function(){ }






    });//////////////////


 return 1;


}

//////////////////////////////////////////////////77
function WebActual(){

 chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      tabURL = tabs[0].url;

      //alert(tabs[0].id);

//chrome.browserAction.setPopup({popup: 'popup.html'});

var domain = tabURL.replace('http://','').replace('https://','').split(/[/?#]/)[0];
     // alert(domain);



         switch (domain) { 

              case 'autoline.es': 
                  showmodulo("module/autoline.js");
                break;

               case 'my.via-mobilis.com': 
                  showmodulo("module/europa.js");
                break;


                 case 'www.mascus.es': 
                  showmodulo("module/mascus.js");
                break;


                 case 'www.milanuncios.com': 
                  showmodulo("module/milanuncios.js");
                break;





         }
        

   });



}