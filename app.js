(function(){var id=window.PIXEL_ID;if(!id)return;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
fbq("init",String(id));fbq("track","PageView");
if(document.getElementById("orderForm"))fbq("track","ViewContent",{content_name:document.title,currency:"VND"});
})();
(function(){
var f=document.getElementById("orderForm");if(!f)return;
var tong=document.getElementById("tong"),msg=document.getElementById("msg");
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".")+"đ"}
function cur(){var r=f.querySelector('input[name=combo]:checked');return r?r.value.split("|"):["",0]}
function upd(){tong.textContent=fmt(cur()[1])}
f.addEventListener("change",upd);upd();
function show(d,demo){
 var old=document.getElementById("okModal");if(old)old.remove();
 var o=document.createElement("div");o.id="okModal";o.className="ovl";
 var b=document.createElement("div");b.className="mdl";b.setAttribute("role","dialog");
 var h=document.createElement("div");h.className="tick";h.textContent="✓";b.appendChild(h);
 var t=document.createElement("h3");t.textContent="Đặt hàng thành công";b.appendChild(t);
 var rows=[["Sản phẩm",d.san_pham],["Gói mua",d.combo],["Tổng tiền",fmt(d.tong_tien)+" (thanh toán khi nhận hàng)"],["Họ tên",d.ten],["Số điện thoại",d.sdt],["Địa chỉ",d.dia_chi]];
 var dl=document.createElement("dl");rows.forEach(function(r){var a=document.createElement("dt");a.textContent=r[0];var c=document.createElement("dd");c.textContent=r[1];dl.appendChild(a);dl.appendChild(c)});b.appendChild(dl);
 var p=document.createElement("p");p.className="ship";p.textContent="Thời gian giao hàng từ 2-4 ngày tùy khu vực. Vui lòng để ý điện thoại để nhận cuộc gọi xác nhận từ PLV.";b.appendChild(p);
 if(demo){var n=document.createElement("p");n.className="demo";n.textContent="Bản demo: đơn chưa được gửi đi.";b.appendChild(n)}
 var x=document.createElement("button");x.type="button";x.textContent="Đóng";x.onclick=function(){o.remove()};b.appendChild(x);
 o.appendChild(b);o.addEventListener("click",function(e){if(e.target===o)o.remove()});document.body.appendChild(o);
}
f.addEventListener("submit",function(e){e.preventDefault();
 if(f.website.value)return;
 var c=cur(),btn=f.querySelector("button");
 var d={time:new Date().toLocaleString("vi-VN"),san_pham:f.dataset.product,combo:c[0],tong_tien:c[1],ten:f.ten.value.trim(),sdt:f.sdt.value.trim(),dia_chi:f.diachi.value.trim(),trang:location.pathname.split("/").pop()};
 if(!window.ORDER_URL){show(d,true);return}
 btn.disabled=true;msg.className="";msg.textContent="Đang gửi...";
 fetch(window.ORDER_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)})
 .then(function(){msg.textContent="";if(window.fbq)fbq("track","Lead",{value:Number(d.tong_tien),currency:"VND",content_name:d.san_pham});show(d,false);f.reset();upd();btn.disabled=false})
 .catch(function(){msg.className="err";msg.textContent="Chưa gửi được. Vui lòng thử lại hoặc gọi 0869.333.779.";btn.disabled=false});
});})();
