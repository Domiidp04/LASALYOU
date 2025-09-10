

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
          //  PonerManual();
            showdatos(obj);

}


//************** MUESTRA LOS DATOS EN LA WEB *****************************************

function showdatos(obj){

//$("select[name='v--trademark']").val("2525");
//$("span[title|='MERCEDES-BENZ']").text('DAF');


//*caracteristicas basicas***********************

//alert(Getdia(obj.fecha_ul_in_te));


$("select[name='v--trademark']").val(obj.au_marca);

$("input[name='v--model']").val(obj.modelo); //Modelo :
$("input[name='v--kilometrag']").val(obj.kilometros); //Kilometraje :



$("select[name='v--yearmade']").val(Getano(obj.fecha_matriculacion));
//$("span[title ='2017']").text(Getano(obj.fecha_matriculacion));  //fecha matriculacion año

$("select[name='v--monthmade']").val(Getmes(obj.fecha_matriculacion));
//$("span[title ='Enero']").text(GetmesTexto(obj.fecha_matriculacion));  //fecha matriculacion mes

//primer registro*******************************************************

$("select[name='v--yearreg']").val(Getano(obj.fecha_ul_in_te));
//$("span[title ='2016']").text(Getano(obj.fecha_ul_in_te));  //fecha matriculacion año

$("select[name='v--monthreg']").val(Getmes(obj.fecha_ul_in_te));
//$("span[title ='Febrero']").text(GetmesTexto(obj.fecha_ul_in_te));

$("select[name='v--dayreg']").val(Getdia(obj.fecha_ul_in_te));
//$("span[title ='03']").text(Getdia(obj.fecha_ul_in_te));

// Inspección técnica válida hasta *************************************


$("select[name='v--to_year']").val(Getano(obj.vencimiento_in_te));
//$("span[title ='2023']").text(Getano(obj.vencimiento_in_te));

$("select[name='v--to_month']").val(Getmes(obj.vencimiento_in_te));
//$("span[title ='abril']").text(GetmesTexto(obj.vencimiento_in_te));

$("select[name='v--to_day']").val(Getdia(obj.vencimiento_in_te));
//$("span[title ='05']").text(Getdia(obj.vencimiento_in_te));


$("input[name='v--price']").val(obj.precio); // precio
$("input[name='v--regnomer']").val(obj.codigo); // Id. de stock del proveedor :

// Dimensiones totales :
$("input[name='v--length']").val(obj.longitud); // longitud
$("input[name='v--width']").val(obj.anchura); // anchura
$("input[name='v--height']").val(obj.altura); // altura

//$("input[name='v--tonnage']").val(ToneladasToKilos(obj.carga_util)); //Capacidad de carga :


//$("input[name='v--tonnage']").val(ToneladasToKilos(obj.capacidad_cuba)); //Capacidad de carga :

$("input[name='v--tonnage']").val(obj.capacidad_cuba); //Capacidad de carga :


$("input[name='v--weight']").val(ToneladasToKilos(obj.peso_vacio));  //Peso neto :
$("input[name='v--massa']").val(ToneladasToKilos(obj.ptma));   //Peso bruto :

$("input[name='v--enginepower']").val(obj.potencia);   //potencia

//============================================================================




//literas
var literas = parseInt(obj.literas)+1; //compatibiliza con europa siendo 0 la 1

//alert(literas.toString());

$("select[name='v--sleeper']").val(literas.toString()); //literas
//$("span[title ='1']").text(obj.literas);

//normas Euro :
$("select[name='v--euro']").val(obj.normas);
//$("span[title ='6']").text(obj.normas);

//Ejes :
$("select[name='v--axel_num']").val(obj.numero_ejes);
//$("select[name='v--axel_num']").val(obj.ejes);   //numero ejes
//$("span[title ='8']").text(obj.numero_ejes);

//Configuración del eje :


$("select[name='v--axel_formula']").val(GetConfiEjeSelect(obj.ejes));
//$("span[title ='4x2']").text(GetConfiEjeSpan(obj.ejes));

//Distancia entre ejes :
$("input[name='v--baza_len']").val(obj.distancia_ejes);

$("select[name='v--suspension']").val(GetSuspension(obj));
//$("span[title ='hidráulica']").text(GetSuspensionSpan(obj));


$("select[name='v--fuel']").val("4116");

$("textarea[name='v--comment-es']").val(obj.informacion_com);

// tipo de frenos

$("select[name='v--torm_type']").val(obj.tipo_frenos);
//$("span[title ='disco']").text(GetTipoFrenosSpan(obj.tipo_frenos));


//var neumaticos = 100-parseInt(obj.deterioro_ne_de) // convierte el % a deterioro de 20 a 80
//alert(neumaticos.toString());

//$("input[name='v--rezina_ost']").val(neumaticos.toString()); //Estado del neumático :

$("input[name='v--rezina_ost']").val(obj.deterioro_ne_de); //Estado del neumático :

//$("input[name='v--rezina_ost_mm']").val(obj.dimension_ne_de); //mm
$("input[name='v--rezina_razm']").val(obj.dimension_ne_de); //Tipo de neumático :


////

$("select[name='v--body_mark_aerial_platform']").val(obj.marca_elevador);// marca elevador
$("input[name='v--body_model']").val(obj.modelo_elevador); //modelo elemador
$("input[name='v--spec_vysota_podjema']").val(obj.altura_elevador); //altura elemador
$("input[name='v--spec_vylet_strely']").val(obj.largo_brazo_grua); //mlargo brazo grua

$("input[name='v--cubature']").val(obj.volumen); //mlargo brazo grua


$("input[name='v--narabotka']").val(obj.numero_ho); //numero de horas tractores

$("select[name='v--pallet_capacity']").val(obj.capacidad_palet);// capacidad de palet
$("select[name='v--axel_mark']").val(obj.marca_eje);// marca del eje
$("select[name='v--kpp_num']").val(obj.transmisiones);// Trasmisiones

$("input[name='v--refr_from_t']").val(obj.temperatura_mas);// Control de temperatura 
$("input[name='v--refr_till_t']").val(obj.temperatura_menos);// Control de temperatura 





 //grua autocargante

if(obj.grua_autocargante != '0')
     $("input[name='v--kran']").prop( "checked", true );
     else
       $("input[name='v--kran']").prop( "checked", false );



$("select[name='v--refrigerator']").val(GetFrigorifico()); //Equipo frigorífico :
$("select[name='v--kpp_type']").val(GetCajaCambio()); //cja de cambio :


Chequeos(obj.abs, "input[name='v--abs']");
Chequeos(obj.direccion_asistida, "input[name='v--gidrousil']");
Chequeos(obj.airbag, "input[name='v--airbag']");
Chequeos(obj.asiento_con_suspension, "input[name='v--pnevmosid']");
Chequeos(obj.climatizacion, "input[name='v--klimat_kontrol']");
Chequeos(obj.cierre_centralizado, "input[name='v--centralnyj_zamok']");
Chequeos(obj.ordenador_bordo, "input[name='v--comp']");
Chequeos(obj.enganche_remolque, "input[name='v--farkop']");
Chequeos(obj.regulador_velocidad, "input[name='v--speed_limit']");
Chequeos(obj.retrovisores_electricos, "input[name='v--el_zerkala']");
Chequeos(obj.asiento_calefacion, "input[name='v--podogrev_sidenij']");
Chequeos(obj.calefacion_estatica, "input[name='v--obogrevatel']");
Chequeos(obj.tacografo, "input[name='v--tahograf']");
Chequeos(obj.retardador_integrado, "input[name='v--intarder']");
Chequeos(obj.trampilla_elevadora, "input[name='v--gidrobort']");

Chequeos(obj.aire_acondicionado, "input[name='v--conditioner']");
Chequeos(obj.ebs, "input[name='v--ebs']");

Chequeos(obj.puertas_traseras, "input[name='v--zadnie_dveri']");
Chequeos(obj.puerta_lateral, "input[name='v--side_door']");
Chequeos(obj.ganchos_carne, "input[name='v--kryuki_dlya_myasa']");
Chequeos(obj.visera_parasol, "input[name='v--kozyrek']");
Chequeos(obj.control_crucero_tempomat, "input[name='v--tempomat']");
Chequeos(obj.freno_motor, "input[name='v--motor_tormoz']");
Chequeos(obj.spoilers, "input[name='v--spojler']");

Chequeos(obj.radio_coche, "input[name='v--avtomagnitola']");
Chequeos(obj.lubricacion_central, "input[name='v--smazka']");

Chequeos(obj.caja_palets, "input[name='v--pallet_box']");
Chequeos(obj.eje_elevacion, "input[name='v--podjemnaja_osj']");

Chequeos(obj.filtro_antiparticulas, "input[name='v--particle_filter']");
Chequeos(obj.eev, "input[name='v--eev']");
Chequeos(obj.deposito_adblue, "input[name='v--e_adblue']");

Chequeos(obj.elevalunas_electricos, "input[name='v--el_stekla']");
Chequeos(obj.luces_antiniebla, "input[name='v--protiv_fary']");
Chequeos(obj.navegacion, "input[name='v--navigacija']");
Chequeos(obj.refrigerador, "input[name='v--holodilnik']");
Chequeos(obj.espejos_regulables, "input[name='v--el_zerkala']");
Chequeos(obj.techo_solar, "input[name='v--luk']");


////////////////////////////////////////////////////////////////////////7
Chequeos(obj.bloque_diferencial, "input[name='v--block_differ']");
Chequeos(obj.caja_herramientas, "input[name='v--instrum_box']");
Chequeos(obj.telma, "input[name='v--telma']");
//Chequeos(obj.techo_practicable, "input[name='v--telma']");




/*$("select[name='v--cabine']").val("4000");

$("select[name='v--obogrevatel_mark']").val("4046");
$("select[name='v--engine_mark']").val("4236");

$("select[name='v--suspension']").val("4998");


$("select[name='v--axel_mark']").val("4014");
$("select[name='v--torm_type']").val("4194");



$("input[name='v--engine']").val("El Gran pequeñajo");
$("input[name='v--baza_len']").val("ni idea");
$("input[name='v--rezina_razm']").val("redondo?");

$("input[name='v--rezina_ost_mm']").val("100");




//$("span[title|='2017']").text('2018');





$("input[name='v--abd']").prop( "checked", true );
$("#provide-by-axles-cb").prop( "checked", true );*/

 //alert("huevo");






}

//*************** prepara la web*******************

function PreparaWeb() {

$('select.select2-hidden-accessible').removeClass("select2-hidden-accessible");
$('span.select2-selection__rendered').remove();
$('span.select2-selection').remove();
$('span.select2-container').remove();

$('div.section-content').show();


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

// devuelve el dia

function Getdia(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);

  return pad(d.getDate());

 }


// convertidor ejes de europa a autoline***********************
function GetConfiEjeSelect(value) {

var valor;

switch (value) {
    case "1":
       valor="4157";  //4x2
        break;
    case "2":
       valor="4167";
       break;
     case "3":
       valor="4158";
       break;
      case "4":
       valor="4168";
       break;
      case "5":
       valor="4179";
       break;
      case "6":
       valor="4183";
       break;
      case "7":
       valor="4188";
       break;
      case "8":
       valor="4169";
       break;


}


  return valor;

 }



function GetConfiEjeSpan(value) {

var valor;

switch (value) {
    case "1":
       valor="4x2";
        break;
    case "2":
       valor="4x4";
       break;
     case "3":
       valor="6x2";
       break;
      case "4":
       valor="6x4";
       break;


}


  return valor;

 }


// suspension *****************************************
function GetSuspension(obj) {

if(obj.suspension_ne !="0")
    return "4362";

if(obj.suspension_hi !="0")
    return "4998";

if(obj.suspension_me !="0")
    return "4363";

if(obj.suspension_rene !="0")
    return "4361";  

 }

 function GetSuspensionSpan(obj) {

if(obj.suspension_ne !="0")
    return "neumática/neumática";

if(obj.suspension_hi !="0")
    return "resorte/neumática";

if(obj.suspension_me !="0")
    return "resorte/resorte";

 }


 function GetTipoFrenosSpan(value) {

var valor;

switch (value) {
    case "4194":
       valor="disco";
        break;
    case "4195":
       valor="tambor";
       break;



}


  return valor;

 }

//****************************************
function GetFrigorifico() {


var valor;

switch (obj.carroceria_marca) {
    case "124":
       valor="4064";
        break;
    case "6973":
       valor="4054";
       break;

    case "744":
       valor="4055";
       break;


}


  return valor;



}





//*************************************************

function GetCajaCambio() {


var valor;

switch (obj.caja_cambio) {
    case "0": //manual
       valor="4136";
        break;
    case "1":  // automatica
       valor="4137";
       break;


}


  return valor;



}

///////////////////////////////////////////////
function ToneladasToKilos(toneladas){

           if($.isNumeric(toneladas)){
               return parseFloat(toneladas)*1000;
           }

}


/////////////////// pone en rojo para campos manuales
function PonerManual(){

      // $("select[name='v--trademark']").css('background-color', '#88f774');



}


////////////////////////////////////////////777
function Chequeos(opc,chec) {

//alert(opc + " " + chec);



       switch (opc) {
              case "0":
                 $(chec).prop( "checked", false );
              break;
              case "on":
                 $(chec).prop( "checked", true );
        }





}


