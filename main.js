const {app,BrowserWindow,Menu}=require('electron');
app.setAppUserModelId('com.studyspace.app');
app.whenReady().then(()=>{Menu.setApplicationMenu(null);
 const w=new BrowserWindow({width:1280,height:820,minWidth:900,minHeight:600,backgroundColor:'#101216',title:'StudySpace',icon:'www/assets/icons/icon.png'});
 w.loadFile('www/index.html')});
app.on('window-all-closed',()=>app.quit());
