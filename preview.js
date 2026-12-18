document.addEventListener("submit",event=>{
 event.preventDefault();
 const form=event.target;
 let status=form.querySelector(".preview-demo-status");
 if(!status){status=document.createElement("p");status.className="preview-demo-status";status.setAttribute("role","status");form.append(status);}
 status.textContent="Demo complete. Nothing was sent or saved.";
 status.setAttribute("tabindex","-1");status.focus();
});
window.addEventListener("DOMContentLoaded",()=>{
 const topic=new URLSearchParams(location.search).get("topic");
 const select=document.querySelector("select[name=topic]");
 if(select&&topic&&[...select.options].some(option=>option.value===topic)){
  select.value=topic;select.dispatchEvent(new Event("change",{bubbles:true}));
 }
});