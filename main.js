const {app,BrowserWindow,Menu}=require("electron");
Menu.setApplicationMenu(null);
app.whenReady().then(()=>{const w=new BrowserWindow({width:900,height:900,title:"LIFEROLL",backgroundColor:"#0d1017"});w.loadFile("www/index.html")});
app.on("window-all-closed",()=>app.quit());
