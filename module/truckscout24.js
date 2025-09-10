
/*
*************************************************************
**********  Victor Algaba 19 de julio del 2018
****************************************************************
*/





chrome.runtime.onMessage.addListener(mensaje);

function mensaje(message){

 obj = message.codigo;

 chrome.runtime.onMessage.removeListener(mensaje);

            PonerManual();
            showdatos(obj);

}



//************** MUESTRA LOS DATOS EN LA WEB *****************************************

function showdatos(obj){




  $("#model").val(obj.modelo) // modelo
 // $("#powerinkw").val(obj.potencia) //potencia

CvToKw(obj.potencia);


  $("#powerinkw").val(CvToKw(obj.potencia)) //potencia

  $("#mileage").val(obj.kilometros) //kilometros
  $("#vehicleno").val(obj.codigo)  //Mi Nº de vehículo

  // vehiculo nuevo / accidentado ***********************

if(obj.vehiculo_nuevo != '0')
     $("#newcar").prop( "checked", true );
     else
       $("#newcar").prop( "checked", false );

if(obj.vehiculo_accidentado != '0')
     $("#accidented").prop( "checked", true );
     else
       $("#accidented").prop( "checked", false );


  //alert(Getmes(obj.fecha_matriculacion));

$("#firstreg_mth").val(Getmes(obj.fecha_matriculacion));  //primera matriculacion mes
$("#firstreg_year").val(Getano(obj.fecha_matriculacion)); //primera matriculacion año
$("#production_year").val(Getano(obj.fecha_matriculacion)); // año FABRICACION

$("#tuv_mth").val(Getmes(obj.fecha_ul_in_te));  //ITV mes
$("#tuv_year").val(Getano(obj.fecha_ul_in_te)); // itv año

var ejes=parseInt(obj.ejes)+6; // convierte de europa camiones a truckscout
//alert(ejes);

$("#axeconfig_id").val(ejes); //Configuración de ejes

/*$("#price").hide();
$("#vehVATvalue").hide();
$("#nettoLabel").hide();
$("label[for='vehVATvalue']").hide();

$("#pricebrutto").prop('disabled', false);*/


$("#vehVAT").prop( "checked", false );
//$("#pricebrutto").val("1"); //precio
$("#price").val("1"); //precio
$("#price").focus();

// *******  Posibilidad de leasing  Posibilidad de financiación activados

$("#leasing").prop( "checked", true );
$("#financing").prop( "checked", true );


//parseInt(obj.peso_vacio)*1000

/*$("#overallweight").val(obj.ptma); //peso total permitido
$("#operationweightinkg").val(obj.mma); //tonelaje permitido
$("#maxloadweightinkg").val(obj.carga_util); //carga util
$("#emptyweightinkg").val(obj.peso_vacio); //tara*/



    // $("#overallweight").val(parseInt(obj.ptma)*1000); //peso total permitido
 $("#overallweight").val(ToneladasToKilos(obj.ptma)); //peso total permitido
 $("#operationweightinkg").val(ToneladasToKilos(obj.mma)); //tonelaje permitido
 $("#maxloadweightinkg").val(ToneladasToKilos(obj.carga_util)); //carga util
 $("#emptyweightinkg").val(ToneladasToKilos(obj.peso_vacio)); //tara





$("#cargolengthinmm").val(obj.longitud); //Longitud del espacio de carga
$("#cargoheightinmm").val(obj.altura); //Altura del espacio de carga
$("#cargowidthinmm").val(obj.anchura); //Anchura del espacio de carga
$("#cargovolumeinm3").val(obj.superficie); //Volumen de carga

$("#catalysator_id").val(GetNorma()); //normas europeas
$("#fuel_id").val("2"); //Tipo de combustible diesel

$("#suspension_id").val(GetSuspension()); //Suspensión
$("#gearingtype_id").val(GetCajaCambio()); //caja cambios

$("#tiresize").val(obj.dimension_ne_de); //Tamaño de los neumáticos


$("#comment").val(obj.informacion_com);




 //alert("huevo");





Chequeos(obj.grua_autocargante, 'eq49');
Chequeos(obj.trampilla_elevadora, "eq50");
Chequeos(obj.enganche_remolque, "eq56");
Chequeos(obj.abs, "eq42");
Chequeos(obj.climatizacion, "eq63");
Chequeos(obj.calefacion_estatica, "eq48");
Chequeos(obj.ordenador_bordo, "eq78");
Chequeos(obj.bloque_diferencial, "eq53");
Chequeos(obj.regulador_velocidad, "eq46");
Chequeos(obj.control_estabilida, "eq43");
Chequeos(obj.gps, "eq44");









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

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);

  return d.getMonth()+1;

 }


//devuelve el mes en formato texto
function GetmesTexto(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);
    var meses = new Array ("Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre");



  return meses[d.getMonth()];

 }

// devuelve el dia

function Getdia(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);

  return pad(d.getDate());

 }

//**************************** compatibiliza la suspension
function GetSuspension(){

var suspension;
suspension='0';


if(obj.suspension_ne != '0'){
  suspension='3';

}
if(obj.suspension_hi != '0'){
  suspension='4';

}
if(obj.suspension_me != '0'){
  suspension='1';

}


return suspension;


}

//*****************************////

function GetCajaCambio(){
var cajacambio;

       switch (obj.caja_cambio) {
            case "0":
              cajacambio='1'
        break;
            case "1":
               cajacambio='3'
                break;

            case "2":
               cajacambio='0'

       }


    return cajacambio;

  }



function GetNorma(){
var normas;

  switch (obj.normas) {
            case "0":
              normas='0'
        break;
            case "1":
               normas='1'
                break;

            case "2":
               normas='2'
               break;

           case "3":
               normas='3'
               break;

            case "4":
               normas='5'
               break;

            case "5":
               normas='6'
               break;

            case "6":
               normas='7'
               break;



       }





  return normas;

  }

//////////////////////////////////
function CvToKw(cv){

var kw;
kw= cv * 0.7457 ;
 // alert(kw.toFixed(2));
//x = Math.round(20.5);
//return kw.toFixed(0) // resetea a dos decimales 268
return Math.round(kw);

}

///////////////////////////////////////////////
function ToneladasToKilos(toneladas){

           if($.isNumeric(toneladas)){
               return parseFloat(toneladas)*1000;
           }

}


/////////////////// pone en rojo para campos manuales
function PonerManual(){

       $("#substructure_id").css('background-color', '#88f774');
       $("#make_id").css('background-color', '#88f774');


}



////////////////////////////////////////////777
function Chequeos(opc,chec) {

//alert(opc + " " + chec);



       switch (opc) {
              case "0":
                 $("#" + chec).prop( "checked", false );
              break;
              case "on":
                 $("#" + chec).prop( "checked", true );
              break;
              case "1":
                 $("#" + chec).prop( "checked", true );
        }


}