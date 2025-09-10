/*
*************************************************************
**********  Victor Algaba 19 de julio del 2018
****************************************************************
*/





chrome.runtime.onMessage.addListener(mensaje);

function mensaje(message){
  obj = message.codigo;

 chrome.runtime.onMessage.removeListener(mensaje);   
    showdatos(obj);
}




//************** MUESTRA LOS DATOS EN LA WEB *****************************************

function showdatos(obj){



	if(obj==null){
		CodigosWeb();
		return;
	}


//semi-remolques********************+

$("#mapPlaceBox").val('Valencia');
$("#titulo").val(obj.modelo);
$("#vendedor").val('Profesional');
$("#telefono1").val('646597036');

/////////////////////////////////////////////	

$("#marca").val(obj.marca);  
$("#modelo").val(obj.modelo); 
$("#kilometros").val(obj.kilometros); 
$("#ano").val(Getano(obj.fecha_matriculacion)); 
//$("#color").val("morado"); 
$("#m2").val(obj.potencia); 
$("#banos").val(obj.numero_ejes);
$("#texto").val(obj.informacion_com);

$("#precio").val(obj.precio);
$("#nombre").val("Yourtrucks camiones");
$("#email").val("truckocasion02@gmail.com");
$("#repemail").val("truckocasion02@gmail.com");
//$("#telefono1").val("00000000");
//$("#telefono2").val("00000000");
$("#acepto_condiciones_uso_y_politica_de_privacidad").prop( "checked", true );


 //alert("huevo");


$("#ref-park").val('Mar ' + $("#marque").val() + ' Gama ' + $("#gamme").val() + ' Mode ' + $("#modele").val());  


$("input[name='v--model']").val($("select[name='v--trademark']").val()); //Modelo :


}


///////////////////////////////////////////////////////////////
function Getano(inputFormat) {

if(inputFormat=='0000-00-00'){return;} // si la fecha está vacia se va

  function pad(s) { return (s < 10) ? '0' + s : s; }
  var d = new Date(inputFormat);
  
  return d.getFullYear();

 }


 /////////////////////////////////////////////////////7

function CodigosWeb(){



$("#ref-park").val('Mar ' + $("#marque").val() + ' Gama ' + $("#gamme").val() + ' Mode ' + $("#modele").val());  


$("input[name='v--model']").val($("select[name='v--trademark']").val()); //Modelo :



}




















// Informacion principal



