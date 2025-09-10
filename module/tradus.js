

/*
*************************************************************
**********  Victor Algaba 19 de julio del 2018
****************************************************************
*/



chrome.runtime.onMessage.addListener(mensaje);

function mensaje(message){
  obj = message.codigo;

 chrome.runtime.onMessage.removeListener(mensaje);


            PreparaWeb();
            PonerManual();
            showdatos(obj);

}


//************** MUESTRA LOS DATOS EN LA WEB *****************************************

function showdatos(obj){



//*caracteristicas basicas***********************

//alert('JKJKK');


//$("select[name='category_0']").val('1'); //Mes de construcción

//open($("select[name='category_0']"));

  $("input[name='attributes[model]']").val(obj.modelo); //Modelo:


  $("select[name='currency_code']").val("EUR"); //Tipo de moneda
  $("select[name='attributes[priceType]']").val("fixed"); //Tipo de precio





//Información clave***********************************************


 // $("input[name='attributes[constructionYear]']").val(Getano(obj.fecha_matriculacion)); //Año de construcción
  $("textarea[name='attributes[constructionYear]']").val(Getano(obj.fecha_matriculacion)); //Año de construcción

  $("select[name='attributes[constructionMonth]']").val(Getmes(obj.fecha_matriculacion)); //Mes de construcción
 // $("input[name='attributes[mileage]']").val(obj.kilometros); //Kilometraje (km):
 $("textarea[name='attributes[mileage]']").val(obj.kilometros); //Kilometraje (km):

  $("select[name='attributes[condition]']").val("semiNew"); //Condición

  $("input[name='attributes[height]']").val(obj.altura); //Altura (m)
  $("input[name='attributes[width]']").val(obj.anchura); //anchura
  $("input[name='attributes[length]']").val(obj.longitud); //longitud
//  $("input[name='attributes[weight]']").val(obj.peso_vacio); //peso
    $("input[name='attributes[weight]']").val(ToneladasToKilos(obj.peso_vacio)); //peso


 // $("input[name='attributes[hoursRun]']").val(obj.numero_ho); //Horas de funcionamiento (h)
  $("textarea[name='attributes[hoursRun]']").val(obj.numero_ho); //Horas de funcionamiento (h)


  $("input[name='attributes[sellersReference]']").val(obj.codigo); //Referencia del vendedor


//alert(Getmes(obj.fecha_matriculacion));

//Dimensiones***************************************************************************************



$("select[name='attributes[steeringWheelSide]']").val("left-hand"); //Lado del volante
$("select[name='attributes[axleConfiguration]']").val(GetConfiEje(obj.ejes)); //Configuración de ejes

//$("input[name='attributes[frontTireSize]']").val(obj.dimension_ne_de); //Tamaño del neumático delantero
//$("input[name='attributes[rearTireSize]']").val(obj.dimension_ne_tra); //Tamaño del neumático trasero

$("textarea[name='attributes[frontTireSize]']").val(obj.dimension_ne_de); //Tamaño del neumático delantero
$("textarea[name='attributes[rearTireSize]']").val(obj.dimension_ne_tra); //Tamaño del neumático trasero




$("select[name='attributes[cabin]']").val(GetConfiCabina(obj.longitud_cabina)); //Cabina

$("select[name='attributes[fuelType]']").val('diesel'); //Tipo de combustible
$("select[name='attributes[transmission]']").val('manual'); //Transmisión

$("select[name='attributes[emissionLevel]']").val(GetNorma(obj.normas)); //Nivel de emisión

$("input[name='attributes[cargoSpaceWidth]']").val(obj.anchura); //Anchura del espacio de carga (m)
$("input[name='attributes[cargoSpaceLength]']").val(obj.longitud); //Longitud del espacio de carga (m)
$("input[name='attributes[cargoSpaceHeight]']").val(obj.altura); //Altura del espacio de carga (m)
$("input[name='attributes[wheelbase]']").val(obj.distancia_ejes); //Distancia entre ejes
//$("textarea[name='attributes[maxPayload]']").val(obj.carga_util); //Carga máxima (kg)
$("textarea[name='attributes[maxPayload]']").val(ToneladasToKilos(obj.carga_util));

$("textarea[name='attributes[maxPower]']").val(obj.potencia); //Potencia máxima (hp)

$("textarea[name='description']").val(obj.informacion_com); //Descripción





//alert(GetConfiEje(obj.ejes));






}

//*****************************************

function PreparaWeb() {


InputToTextarea("input[name='attributes[constructionYear]']");
InputToTextarea("input[name='attributes[mileage]']");
InputToTextarea("input[name='attributes[hoursRun]']");
InputToTextarea("input[name='attributes[frontTireSize]']");
InputToTextarea("input[name='attributes[rearTireSize]']");
InputToTextarea("input[name='attributes[maxPayload]']");
InputToTextarea("input[name='attributes[maxPower]']");



}

//********************************************************
function InputToTextarea(myinput) {


var $input = $(myinput);
var $textarea = $("<textarea></textarea>").attr({
    id: $input.prop('id'),
    name: $input.prop('name'),
    class: $input.prop('class'),
    rows:  "1",
    value: $input.val(),
    style: "resize:none"
});

$input.after($textarea).remove();


}



//**************************************************
function convertDate(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

//alert(inputFormat);



  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);
  //alert(d.getDate());


  return [pad(d.getDate()), pad(d.getMonth()+1), d.getFullYear()].join('/');
}





// devuelve el año
function Getano(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);

  return d.getFullYear();

 }

// devuelve el mes
function Getmes(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ?   s : s; } //exclusiva tradus devuelve un numero "1" en vez de "01"
  var d = new Date(inputFormat);

  return pad(d.getMonth()+1);

 }


//devuelve el mes en formato texto
function GetmesTexto(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);
    var meses = new Array ("Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre");



  return meses[d.getMonth()];

 }

//**********************************************************************************
// devuelve el dia

function Getdia(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);

  return pad(d.getDate());

 }


//******************************************************************
function GetConfiEje(value) {

var valor;

switch (value) {
           case "1":
              valor="4x2-axle-configuration";
               break;
           case "2":
              valor="4x4-axle-configuration";
              break;
           case "3":
              valor="6x2";
              break;
           case "4":
              valor="6x4";
              break;
           case "5":
              valor="6x6";
              break;
           case "6":
              valor="8x2";
              break;
           case "7":
              valor="8x4";
              break;
           case "8":
              valor="8x8";
              break;

          }

return valor;

 }


//***********************************************************
function GetConfiCabina(value) {

var valor;

switch (value) {
           case "0":
              valor="day-cab";
               break;
           case "2":
              valor="sleeper-cab";
              break;
           case "4":
              valor="";
              break;


          }

return valor;

 }



//***********************************************************

function GetNorma(){
var normas;

  switch (obj.normas) {
            case "0":
              normas=''
        break;
            case "1":
               normas='euro1'
                break;

            case "2":
               normas='euro2'
               break;

           case "3":
               normas='euro3'
               break;

            case "4":
               normas='euro4'
               break;

            case "5":
               normas='euro5'
               break;

            case "6":
               normas='euro6'
               break;



       }





  return normas;

  }





function open(elem) {


var element = document.getElementByName("category_0");
var ev = new Event('input', { bubbles: true});
ev.simulated = true;
element.value = "Something new";
element.defaultValue = "Something new";
element.dispatchEvent(ev);




        var e = document.createEvent("MouseEvents");
        e.initMouseEvent("mousedown", true, true, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
        elem[0].dispatchEvent(e);



}

///////////////////////////////////////////////
function ToneladasToKilos(toneladas){

           if($.isNumeric(toneladas)){
               return parseFloat(toneladas)*1000;
           }

}



/////////////////// pone en rojo para campos manuales
function PonerManual(){

         $("select[name='category_0']").css('background-color', '#88f774');
         $("select[name='category_1']").css('background-color', '#88f774');
         $("select[name='category_2']").css('background-color', '#88f774');


}
