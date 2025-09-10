
/*
*************************************************************
**********  Victor Algaba 19 de julio del 2018
****************************************************************
*/





chrome.runtime.onMessage.addListener(mensaje);

function mensaje(message){
    obj = message.codigo;

 chrome.runtime.onMessage.removeListener(mensaje);

// ajax(codigo);
           // PonerManual();
            showdatos(obj);

}





//************** MUESTRA LOS DATOS EN LA WEB *****************************************

function showdatos(obj){

//alert(obj.id);
  //alert(codigo);
 //$("#modele").addClass('hidden');
 //$("#modele_free").removeClass('hidden');

//$("#modele_libre").val(obj.modelo); //Modelo :



//$("#marque").val(obj.eu_marca);  //marca
//AddCombo('#gamme', obj.eu_gama, obj.modelo);
//AddCombo('#modele', obj.eu_modelo, obj.modelo);






//informacion principal
//$("#marque").val(codigo);  //marca


//$("#gamme").val(obj.gama);
//$("#modele_free").val(obj.modelo);


//$("#variante").val("75"); //carroceria
//$("#essieux").val("2");


$("#energie").val("3");   //gasoil
//$("#sousVariante").val("22");  //bajo carroceria


$("#marqueVariante").val(obj.carroceria_marca);

//equipamiento

$("#Km").val(obj.kilometros);
$("#CV").val(obj.potencia);
$("#cylindree").val(obj.cilindrada);
$("#tank_capacity").val(obj.capacidad_cuba);

$("#ref-park").val(obj.codigo);

//$("#aDebattre").prop( "checked", true ); //precio negociable
//alert(obj.distancia_ejes);
//dimensiones

$("#empat").val(obj.distancia_ejes);
$("#haut").val(obj.altura);
$("#larg").val(obj.anchura);
$("#long").val(obj.longitud);
$("#surface").val(obj.superficie);
//$("#volume").val("40");

//neumaticos

$("#rear_tyre_condition").val(obj.deterioro_ne_tra);
$("#front_tyre_condition").val(obj.deterioro_ne_de );
$("#front_tyre_size").val(obj.dimension_ne_de );
$("#rear_tyre_size").val(obj.dimension_ne_tra);
$("#Rens_pneus").val(obj.estado_di_ne );





 //equipamiento

if(obj.suspension_ne != '0')
     $("#susp_air").prop( "checked", true );
     else
       $("#susp_air").prop( "checked", false );

if(obj.suspension_hi != '0')
     $("#susp_hydrau").prop( "checked", true );
       else
        $("#susp_hydrau").prop( "checked", false );

 if(obj.suspension_me != '0')
     $("#susp_meca").prop( "checked", true );
       else
        $("#susp_meca").prop( "checked", false );



//.........

//tonelaje
$("#CU").val(obj.carga_util);
$("#pav").val(obj.peso_vacio);
$("#ptc").val(obj.mma);
$("#ptra").val(obj.ptma);



//Información complementaria

// caja de cambio****************************************************

switch (obj.caja_cambio) {
    case "0":
        $("#boite_vitesse_typ-0").prop( "checked", true );
        break;
    case "1":
        $("#boite_vitesse_typ-1").prop( "checked", true );
       }



$("#boite_vitesse").val(obj.precision_cambio);
//...................


$("#prix").val(obj.precio);


$("#remarque").val(obj.informacion_com);




//alert(obj.normas);

//*********** normas erupeas*************************************

switch (obj.normas) {
       case "0":
        $("#norme_euro-0").prop( "checked", true );
        break;
    case "1":
        $("#norme_euro-1").prop( "checked", true );
        break;
    case "2":
        $("#norme_euro-2").prop( "checked", true );
        break;
    case "3":
        $("#norme_euro-3").prop( "checked", true );
        break;
    case "4":
        $("#norme_euro-4").prop( "checked", true );
        break;
    case "5":
        $("#norme_euro-5").prop( "checked", true );
        break;
    case "6":
        $("#norme_euro-6").prop( "checked", true );
}

 //alert(obj.literas +'  '+ obj.id);

//literas***************************************************
switch (obj.literas) {

       case "0":
        $("#couchette-0").prop( "checked", true );
        break;
         case "1":
        $("#couchette-1").prop( "checked", true );
}


///Altura de cabina*****************************************

switch (obj.altura_cabina) {
     case "0":
        $("#hauteur_cab-0").prop( "checked", true );
        break;
     case "1":
        $("#hauteur_cab-1").prop( "checked", true );
        break;
     case "2":
        $("#hauteur_cab-2").prop( "checked", true );
}

//Longitud cabina***********************************************

switch (obj.longitud_cabina) {
     case "0":
        $("#long_cabine-0").prop( "checked", true );
        break;
     case "1":
        $("#long_cabine-1").prop( "checked", true );
        break;
     case "2":
        $("#long_cabine-2").prop( "checked", true );
        break;
      case "3":
        $("#long_cabine-3").prop( "checked", true );

}

//Tipo cabina*******************************************************
switch (obj.tipo_cabina) {
     case "0":
        $("#typ_cab-0").prop( "checked", true );
        break;
     case "1":
        $("#typ_cab-1").prop( "checked", true );
}


///******************* gruas ***************************

switch (obj.grua_autocargante) {
     case "0":
        $("#grue").prop( "checked", false );
        break;
     case "1":
        $("#grue").prop( "checked", true );
}



//$("#norme_euro-6").prop( "checked", true );
//$("#aDebattre").prop( "checked", true );




$("#date").val(convertDate(obj.fecha_matriculacion));
$("#essieux").val(obj.ejes);  //ejes

$("#ess_semi").val(obj.ejes_semiremolque);  //ejes semiremolque

//$("#essieux").val('2');

//alert(obj.numero_ho);


$("#nb_place_deb").val(obj.numero_pla_pie); //numero plazas de pie
$("#nb_place_ass").val(obj.numero_pla_sen); //numero plazas sentados
$("#Heures").val(obj.numero_ho); //numero de horas tractores





//*********** tacografo ***********************************

$("#dat_contro").val(convertDate(obj.fecha_ul_vi_ta));
$("#dat_min").val(convertDate(obj.fecha_ul_in_te));
$("#dat_min_val").val(convertDate(obj.vencimiento_in_te));
$("#typ_min").val(obj.tipo_ins_te);



Chequeos(obj.abs, 'abs');
Chequeos(obj.adr, 'adr');
Chequeos(obj.bloque_diferencial, 'bloc_diff');
Chequeos(obj.control_estabilida, 'esp');
Chequeos(obj.deposito_suplementario, 'reservoir');
Chequeos(obj.direccion_asistida, 'dir_ass');
Chequeos(obj.enganche, 'crochet');
Chequeos(obj.airbag, 'airbag');
Chequeos(obj.alarma_marcha_atras, 'Avertisseur_AR');
Chequeos(obj.asiento_con_suspension, 'siege_susp');
Chequeos(obj.climatizacion, 'Clim');
Chequeos(obj.cierre_centralizado, 'ferm_central');
Chequeos(obj.ordenador_bordo, 'ordi');
Chequeos(obj.enganche_remolque, 'att_rem');
Chequeos(obj.regulador_velocidad, 'regu_vitesse');
Chequeos(obj.webasto, 'webas');
Chequeos(obj.retrovisores_electricos, 'retro_elec');
Chequeos(obj.ebs, 'ebs');

Chequeos(obj.gps, 'gps');

Chequeos(obj.ganchos_carne, 'meat_holder'); //porta carnes
Chequeos(obj.eje_elevacion, 'ess_relev');
Chequeos(obj.telma, 'telma');

Chequeos(obj.asr, 'asr');
Chequeos(obj.dfr, 'dfr');

Chequeos(obj.retrovisores_electricos_ter, 'retro_elec_chauf');
Chequeos(obj.maletero, 'coffre');
Chequeos(obj.camara_vision_trasera, 'cam_recul');
Chequeos(obj.frigorifico, 'frigo');
Chequeos(obj.techo_practicable, 'toit_ouv');
 //alert("huevo");

$("#marque").val(obj.eu_marca);  //marca

AddCombo('#gamme', obj.eu_gama, obj.modelo);
AddCombo('#modele', obj.eu_modelo, obj.modelo);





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






/////////////////// pone en rojo para campos manuales
function PonerManual(){

          $("#marque").css('background-color', '#88f774');
          $("#gamme").css('background-color',  '#88f774');
          $("#modele").css('background-color', '#88f774');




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
        }


}

/////////////////////////////////////////////////

function AddCombo(combo,dato,modelo){

  $(combo).append($('<option>', {
                                value: dato,
                                text : dato
                            }));

$(combo).val(dato); 



         if(dato=='') { 

           $("#modele").addClass("hidden");
           $("#modele_free").removeClass("hidden");
           $("#modele_free").val(modelo);
           
           $("#modele_libre").val(modelo);

         }

}