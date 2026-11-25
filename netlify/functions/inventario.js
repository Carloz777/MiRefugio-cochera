const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTHMND5tQIG37ZrUiI0Edt14x6Fx0qKIgMLGz1mIbq_F6V6YB4SwJVppEFrJV2m-5P1eEV63eLjuyuL/pub?gid=0&single=true&output=csv';
exports.handler = async (event) => {
 if(event.httpMethod !== 'GET') return {statusCode:405,body:'Metodo no permitido'};
 try {
 const r=await fetch(CSV_URL,{redirect:'follow',cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(!r.ok) throw new Error('Google Sheets: '+r.status);
 const csv=(await r.text()).replace(/^\uFEFF/,'');
 if(!csv.startsWith('nombre,precio,img,stock,stock_peatonal,activo')) throw new Error('Formato incorrecto');
 return {statusCode:200,headers:{'Content-Type':'text/csv; charset=utf-8','Cache-Control':'no-store, max-age=0'},body:csv};
 } catch(e){console.error(e.message);return {statusCode:502,body:'Inventario temporalmente no disponible'};}
};
