const M_WIDTH=450, M_HEIGHT=800;
var app ={stage:{},renderer:{}},fbs, assets={},objects={},some_process = {},my_data={stars:0}, my_turn=false, LANG = 0, git_src="";

irnd=(min,max)=>{
	min=Math.ceil(min)
	max=Math.floor(max)
	//return Math.floor(rng.next()*(max-min+1))+min
	return Math.floor(Math.random()*(max-min+1))+min
}

const COM_URL='https://akukamil.github.io/com'

const dirs=[[0,-1],[0,1],[-1,0],[1,0]]
let CELL_ON_STAGE_SIZE=45
const IMG_SIZE=800
const imgLoader=new PIXI.Loader()
const CELL_FRAME_COLOR=0xffffff
let TM={s:0,ms:0}
const rangeInc = (n, m) => Array.from({ length: m - n + 1 }, (_, i) => n + i);
const puzzleImages={}
const worldsData=[
	{conf:5,theme:"food",pics:rangeInc(0,2)},
	{conf:5,theme:"movies",pics:rangeInc(0,4)},
	{conf:5,theme:"cartoons",pics:rangeInc(0,4)},
	{conf:5,theme:"food",pics:rangeInc(3,5)},
	{conf:5,theme:"movies",pics:rangeInc(5,11)},
	{conf:5,theme:"cartoons",pics:rangeInc(5,11)},
	{conf:6,theme:"food",pics:rangeInc(6,10)},
	{conf:6,theme:"movies",pics:rangeInc(12,19)},
	{conf:6,theme:"cartoons",pics:rangeInc(12,19)},
	{conf:6,theme:"food",pics:rangeInc(11,18)},
	{conf:6,theme:"movies",pics:rangeInc(20,27)},
	{conf:6,theme:"cartoons",pics:rangeInc(20,27)},
	{conf:7,theme:"other",pics:rangeInc(0,9)},
	{conf:7,theme:"cats",pics:rangeInc(0,9)},
	{conf:7,theme:"cartoons",pics:rangeInc(28,37)},
	{conf:7,theme:"interior",pics:rangeInc(0,11)},
	{conf:7,theme:"cats",pics:rangeInc(10,21)},
	{conf:7,theme:"cartoons",pics:rangeInc(38,49)},
	{conf:8,theme:"interior",pics:rangeInc(12,23)},
	{conf:8,theme:"other",pics:rangeInc(10,19)},
	{conf:8,theme:"cartoons",pics:rangeInc(50,63)},
	{conf:8,theme:"interior",pics:rangeInc(24,48)},
	{conf:8,theme:"winter",pics:rangeInc(0,20)},
	{conf:8,theme:"cartoons",pics:rangeInc(64,78)},
	{conf:8,theme:"interior",pics:rangeInc(49,62)},
	{conf:8,theme:"winter",pics:rangeInc(21,41)},
	{conf:8,theme:"cartoons",pics:rangeInc(79,98)},
	{conf:8,theme:"food",pics:rangeInc(19,36)},
	{conf:8,theme:"movies",pics:rangeInc(28,42)},
	{conf:8,theme:"houses",pics:rangeInc(0,19)},
	{conf:8,theme:"food",pics:rangeInc(37,54)},
	{conf:8,theme:"movies",pics:rangeInc(43,57)},
	{conf:8,theme:"cartoons",pics:rangeInc(99,118)},
	{conf:8,theme:"cats",pics:rangeInc(22,33)},
	{conf:8,theme:"movies",pics:rangeInc(58,69)},
	{conf:8,theme:"cartoons",pics:rangeInc(119,136)},
	{conf:8,theme:"houses",pics:rangeInc(20,35)},
	{conf:8,theme:"food",pics:rangeInc(55,63)},
	{conf:8,theme:"cartoons",pics:rangeInc(137,149)}

]
let all_completed=0

const figures=[
	[[0,0],[1,0],[0,1],[1,1],],
	[[0,0],[0,1],],
	[[0,0],[1,0],],
	[[0,0],[0,1],[0,2],],
	[[0,0],[1,0],[2,0],],
	[[0,0],[1,0],[0,1],],
	[[0,0],[0,1],[1,1],],
	[[1,0],[0,1],[1,1],],
	[[0,0],[1,0],[1,1],],
	[[0,0],[0,1],[0,2],[1,2],],
	[[2,0],[0,1],[1,1],[2,1],],
	[[0,0],[1,0],[1,1],[1,2],],
	[[0,0],[1,0],[2,0],[0,1],],
	[[1,0],[1,1],[0,2],[1,2],],
	[[0,0],[0,1],[1,1],[2,1],],
	[[0,0],[1,0],[0,1],[0,2],],
	[[0,0],[1,0],[2,0],[2,1],],
	[[0,0],[1,0],[2,0],[1,1],],
	[[0,0],[0,1],[1,1],[0,2],],
	[[1,0],[0,1],[1,1],[2,1],],
	[[1,0],[0,1],[1,1],[1,2],],
	[[0,0],[0,1],[1,1],[1,2],],
	[[0,0],[1,0],[1,1],[2,1],],
	[[1,0],[0,1],[1,1],[0,2],],
	[[1,0],[2,0],[0,1],[1,1],],
	[[0,0],[1,0],[0,1],[0,2],[1,2],],
	[[0,0],[1,0],[2,0],[0,1],[2,1],],
	[[0,0],[1,0],[1,1],[0,2],[1,2],],
	[[0,0],[2,0],[0,1],[1,1],[2,1],],
	[[0,0],[1,0],[0,1],[1,1],[0,2],],
	[[0,0],[1,0],[0,1],[1,1],[2,1],],
	[[1,0],[0,1],[1,1],[0,2],[1,2],],
	[[0,0],[1,0],[2,0],[1,1],[2,1],],
	[[0,0],[1,0],[0,1],[1,1],[1,2],],
	[[1,0],[2,0],[0,1],[1,1],[2,1],],
	[[0,0],[0,1],[1,1],[0,2],[1,2],],
	[[0,0],[1,0],[2,0],[0,1],[1,1],]
]

class SeededRandom {
  constructor(seed = Date.now()) {
    this.seed = seed % 2147483647;
    if (this.seed <= 0) this.seed += 2147483646;
  }

  // Generate random number between 0 and 1
  next() {
    this.seed = (this.seed * 16807) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }

  // Generate random number in range [min, max]
  nextBetween(min, max) {
    return min + (max - min) * this.next();
  }

  // Generate random integer in range [min, max]
  nextInt(min, max) {
    return Math.floor(min + (max - min + 1) * this.next());
  }
}

class wCardClass extends PIXI.Container{
	
	constructor(x,y){
		
		super()
		
		this.type='wCard'
		this.worldIndex=-1
		this.comp=0
		this.res_assigned=''
		
		this.bcg=new PIXI.Sprite(assets.wCardBcg)
		this.bcg.width=170
		this.bcg.height=210
		
		this.selFrame=new PIXI.Sprite(assets.wCardSelFrame)
		this.selFrame.width=170
		this.selFrame.height=210
		this.selFrame.visible=false
		
		this.picPreview=new PIXI.Sprite()
		this.picPreview.x=39
		this.picPreview.y=59
		this.picPreview.width=93	
		this.picPreview.height=93
		
		this.progressBarMask=new PIXI.Graphics()
		this.progressBarMask.x=40
		this.progressBarMask.y=150
		this.progressBarMask.beginFill(0xff0000)
		this.progressBarMask.drawRect(0,0,150,40)
		this.progressBarMask.width=0.1
		
		this.progress_bar=new PIXI.Sprite(assets.wCardProgressBarImg)
		this.progress_bar.width=110
		this.progress_bar.height=40
		this.progress_bar.x=30
		this.progress_bar.y=150
		this.progress_bar.mask=this.progressBarMask
		
		this.progress_t=new PIXI.BitmapText('0 / 0', {fontName: 'bahnschrift48s',fontSize: 21,align: 'center'});
		this.progress_t.tint=0xaaffaa;
		this.progress_t.x=85;
		this.progress_t.y=168;
		this.progress_t.anchor.set(0.5,0.5)
	
		this.indexT=new PIXI.BitmapText('0', {fontName: 'bahnschrift48s',fontSize: 23,align: 'center'});
		this.indexT.tint=0xaaffaa;
		this.indexT.x=32;
		this.indexT.y=30;
		this.indexT.anchor.set(0.5,0.5)
	
		this.theme_t=new PIXI.BitmapText('Тема', {fontName: 'bahnschrift48s',fontSize: 25,align: 'center'});
		this.theme_t.tint=0xffffff;
		this.theme_t.x=95;
		this.theme_t.y=35
		this.theme_t.anchor.set(0.5,0.5)
				
		this.conf_t=new PIXI.BitmapText('3x3', {fontName: 'mfont',fontSize: 20,align: 'center'});
		this.conf_t.tint=0xffffff;
		this.conf_t.x=120;
		this.conf_t.y=72;
		this.conf_t.anchor.set(0.5,0.5)
				
		this.lock_icon=new PIXI.Sprite(assets.wCardLockImg)
		this.lock_icon.width=140
		this.lock_icon.height=140
		this.lock_icon.x=100
		this.lock_icon.y=105
		this.lock_icon.anchor.set(0.5,0.5)
		this.lock_icon.visible=false
		
		this.interactive=true
		this.pointerdown=(e)=>{main_menu.pointerdown(e)}		
		this.pointerup=(e)=>{main_menu.pointerup(e,this)}		
		this.pointerupoutside=(e)=>{main_menu.pointerup(e,this)}
		
		this.pivot.x=85
		this.pivot.y=105
		
		this.scale_xy=0.9
		
		this.addChild(this.picPreview,this.bcg,this.selFrame,this.indexT,this.progress_bar,this.progressBarMask,this.progress_t,this.theme_t,this.conf_t,this.lock_icon)
		
	}
	
	setBcg(texture){
						
		const textureWidth = texture.baseTexture.width;
		const textureHeight = texture.baseTexture.height;

		// Calculate the scale to fit the texture to the circle's size
		const scaleX = 87  / textureWidth;
		const scaleY = 87  / textureHeight;

		// Create a new matrix for the texture
		const matrix = new PIXI.Matrix();

		// Scale and translate the matrix to fit the circle
		matrix.scale(scaleX, scaleY);
		this.picPreview.clear()
		this.picPreview.beginTextureFill({texture,matrix})
		this.picPreview.drawCircle(0,0,87*0.5)
		this.picPreview.endFill()
		
	}
	
	setWorld(worldIndex){
						
		this.worldIndex=worldIndex
						
		const wData=worldsData[worldIndex]

		//заполняем данные
		const picsNum=wData.pics.length
		const firstPicIndex=wData.pics[0]
		const completed=wData.comp||0
		this.theme_t.text=wData.theme
		const conf=worldsData[worldIndex].conf
		this.conf_t.text=conf+'x'+conf
		this.indexT.text=worldIndex+1

		const imgName=wData.theme+firstPicIndex


		const curRowOfWorld=Math.floor(this.worldIndex/3)
		
		
		this.lock_icon.visible=false
		if (curRowOfWorld>0){
			
			const prvRow=curRowOfWorld-1		
			const prvWorlds=[worldsData[prvRow*3],worldsData[prvRow*3+1],worldsData[prvRow*3+2]]
			const allCompleted=prvWorlds.every(w=>{
				return w.pics.length===w.comp
			})		
			
			if (!allCompleted)
				this.lock_icon.visible=true
			
		}



		//if there loaded image then just apply it, else add it to loader
		if (puzzleImages[imgName])
			this.picPreview.texture=puzzleImages[imgName]
		else
			previewLoader.add(wData.theme,firstPicIndex)

		
		//filing progress bar
		const w_size=worldsData[worldIndex].pics.length
		this.progress_t.text=completed +' / '+picsNum
		this.progressBarMask.width=90*completed/picsNum
		
	}
	
	async add_progress(){
		
		const w_size=worldsData[this.worldIndex].pics.length
		const comp=Math.max(0,main_menu.get_world_comp(this.worldIndex))
		const tar_comp=comp+1
		const cur_w=140*comp/w_size
		const tar_w=140*tar_comp/w_size
		await anim3.add(this.progressBarMask,{width:[cur_w,tar_w,'linear']}, true, 2)
		this.progress_t.text=tar_comp+' / '+w_size
		
		return tar_comp===w_size
	}
	
}

class dwCardClass extends PIXI.Container{
	
	constructor(x,y){
		
		super()
		
		this.type='dwCard'
		this.bcg=new PIXI.Sprite(assets.dwCardBcg)
		this.bcg.width=240
		this.bcg.height=130
		
		this.picPreview=new PIXI.Sprite()
		this.picPreview.x=39
		this.picPreview.y=59
		this.picPreview.width=93	
		this.picPreview.height=93
		
		this.progressBarMask=new PIXI.Graphics()
		this.progressBarMask.x=40
		this.progressBarMask.y=270
		this.progressBarMask.beginFill(0xff0000)
		this.progressBarMask.drawRect(0,0,150,30)
		this.progressBarMask.width=0.1
		
		this.progress_bar=new PIXI.Sprite(assets.dwCardProgressBarImg)
		this.progress_bar.width=110
		this.progress_bar.height=40
		this.progress_bar.x=110
		this.progress_bar.y=70
		this.progress_bar.mask=this.progressBarMask
		
		this.progress_t=new PIXI.BitmapText('0 / 0', {fontName: 'mfont',fontSize: 23,align: 'center'});
		this.progress_t.tint=0xaaffaa;
		this.progress_t.x=170;
		this.progress_t.y=90;
		this.progress_t.anchor.set(0.5,0.5)
	
		this.theme_t=new PIXI.BitmapText('Тема', {fontName: 'mfont',fontSize: 25,align: 'center'});
		this.theme_t.tint=0xffffff;
		this.theme_t.x=135;
		this.theme_t.y=35
		this.theme_t.anchor.set(0.5,0.5)
				
		this.conf_t=new PIXI.BitmapText('3x3', {fontName: 'mfont',fontSize: 20,align: 'center'});
		this.conf_t.tint=0xffffff;
		this.conf_t.x=190;
		this.conf_t.y=65;
		this.conf_t.anchor.set(0.5,0.5)


		this.interactive=true
		this.pointerdown=(e)=>{main_menu.pointerdown(e)}		
		this.pointerup=(e)=>{main_menu.pointerup(e,this)}		
		this.pointerupoutside=(e)=>{main_menu.pointerup(e,this)}

		this.x=x
		this.y=y
		
		this.addChild(this.picPreview,this.bcg,this.progress_bar,this.progressBarMask,this.progress_t,this.theme_t,this.conf_t)
		
	}
	
	setBcg(res_name){
				
		this.res_assigned=res_name
		const texture=imgLoader.resources[res_name].texture
				
		const textureWidth = texture.baseTexture.width;
		const textureHeight = texture.baseTexture.height;

		// Calculate the scale to fit the texture to the circle's size
		const scaleX = 126 / textureWidth;
		const scaleY = 126 / textureHeight;

		// Create a new matrix for the texture
		const matrix = new PIXI.Matrix();

		// Scale and translate the matrix to fit the circle
		matrix.scale(scaleX, scaleY);
		
		this.picPreview.clear()
		this.picPreview.beginTextureFill({texture,matrix})
		this.picPreview.drawCircle(63,63,63)
		this.picPreview.endFill()
		
	}
	
	setWorld(w_ind){
				
		if (w_ind<0||w_ind>=worldsData.length){
			this.visible=false			
			return
		}
		
		this.visible=true
		this.hash=irnd(1,999999)
		this.worldIndex=w_ind
		this.comp=main_menu.get_world_comp(w_ind)
		
		if (this.comp<0){
			this.lock_icon.visible=true
			this.comp=0
		}else
			this.lock_icon.visible=false
		
		//отображаем уровень
		const human_level=w_ind+1
		this.level_t.text='Уровень '+human_level			

		//заполняем данные
		this.theme_t.text=worldsData[w_ind].theme
		const conf=worldsData[w_ind].conf
		this.conf_t.text=conf[0]+'x'+conf[1]
		
		//заполняем прогресс бар
		const w_size=worldsData[w_ind].pics.length
		this.progress_t.text=this.comp+' / '+w_size
		this.progressBarMask.width=150*this.comp/w_size
		
	}
	
	async add_progress(){
		
		const w_size=worldsData[this.worldIndex].pics.length
		const comp=Math.max(0,main_menu.get_world_comp(this.worldIndex))
		const tar_comp=comp+1
		const cur_w=140*comp/w_size
		const tar_w=140*tar_comp/w_size
		await anim3.add(this.progressBarMask,{width:[cur_w,tar_w,'linear']}, true, 2)
		this.progress_t.text=tar_comp+' / '+w_size
		
		return tar_comp===w_size
	}
	
}

anim3={

	c1: 1.70158,
	c2: 1.70158 * 1.525,
	c3: 1.70158 + 1,
	c4: (2 * Math.PI) / 3,
	c5: (2 * Math.PI) / 4.5,

	slots: new Array(55).fill().map(u => ({obj:{},on:0,block:true,params_num:0,p_resolve:0,progress:0,vis_on_end:false,tm:0,params:new Array(10).fill().map(u => ({param:'x',s:0,f:0,d:0,func:this.linear}))})),

	any_on() {

		for (let s of this.slots)
			if (s.on&&s.block)
				return true
		return false;
	},

	async wait(seconds){
		return	this.add({x:0,visible:false,ready:true, alpha:0},{x:[0,1,'linear']}, false, seconds);
	},

	linear(x) {
		return x
	},

	kill_anim(obj) {

		for (var i=0;i<this.slots.length;i++){
			const slot=this.slots[i];
			if (slot.on&&slot.obj===obj){
				slot.p_resolve(2);
				slot.on=0;
			}
		}
	},

	easeBridge(x){

		if(x<0.1)
			return x*10;
		if(x>0.9)
			return (1-x)*10;
		return 1
	},

	easeOutBack(x) {
		return 1 + this.c3 * Math.pow(x - 1, 3) + this.c1 * Math.pow(x - 1, 2);
	},

	easeOutElastic(x) {
		return x === 0
			? 0
			: x === 1
			? 1
			: Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * this.c4) + 1;
	},

	easeOutSine(x) {
		return Math.sin( x * Math.PI * 0.5);
	},

	easeOutQuart(x){
		return 1 - Math.pow(1 - x, 4);
	},

	easeOutCubic(x) {
		return 1 - Math.pow(1 - x, 3);
	},

	flick(x){

		return Math.abs(Math.sin(x*6.28));

	},

	easeInBack(x) {
		return this.c3 * x * x * x - this.c1 * x * x;
	},

	easeInQuad(x) {
		return x * x;
	},

	easeOutBounce(x) {
		const n1 = 7.5625;
		const d1 = 2.75;

		if (x < 1 / d1) {
			return n1 * x * x;
		} else if (x < 2 / d1) {
			return n1 * (x -= 1.5 / d1) * x + 0.75;
		} else if (x < 2.5 / d1) {
			return n1 * (x -= 2.25 / d1) * x + 0.9375;
		} else {
			return n1 * (x -= 2.625 / d1) * x + 0.984375;
		}
	},

	easeInCubic(x) {
		return x * x * x;
	},

	ease3peaks(x){

		if (x < 0.16666) {
			return x / 0.16666;
		} else if (x < 0.33326) {
			return 1-(x - 0.16666) / 0.16666;
		} else if (x < 0.49986) {
			return (x - 0.3326) / 0.16666;
		} else if (x < 0.66646) {
			return 1-(x - 0.49986) / 0.16666;
		} else if (x < 0.83306) {
			return (x - 0.6649) / 0.16666;
		} else if (x >= 0.83306) {
			return 1-(x - 0.83306) / 0.16666;
		}
	},

	ease2back(x) {
		return Math.sin(x*Math.PI);
	},

	easeInOutCubic(x) {

		return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
	},

	easeInOutBack(x) {

		return x < 0.5
		  ? (Math.pow(2 * x, 2) * ((this.c2 + 1) * 2 * x - this.c2)) / 2
		  : (Math.pow(2 * x - 2, 2) * ((this.c2 + 1) * (x * 2 - 2) + this.c2) + 2) / 2;
	},

	shake(x) {

		return Math.sin(x*4 * Math.PI);


	},

	add (obj, inp_params, vis_on_end, time, block) {

		//если уже идет анимация данного спрайта то отменяем ее
		anim3.kill_anim(obj);


		let found=false;
		//ищем свободный слот для анимации
		for (let i = 0; i < this.slots.length; i++) {

			const slot=this.slots[i];
			if (slot.on) continue;

			found=true;

			obj.visible = true
			obj.ready = false

			//заносим базовые параметры слота
			slot.on=1;
			slot.params_num=Object.keys(inp_params).length;
			slot.obj=obj;
			slot.vis_on_end=vis_on_end;
			slot.block=block===undefined;
			slot.speed=0.01818 / time;
			slot.progress=0;

			//добавляем дельту к параметрам и устанавливаем начальное положение
			let ind=0;
			for (const param in inp_params) {

				const s=inp_params[param][0]??obj[param]
				let f=inp_params[param][1]
				const d=f-s;


				//для возвратных функцие конечное значение равно начальному что в конце правильные значения присвоить
				const func_name=inp_params[param][2];
				const func=anim3[func_name].bind(anim3);
				if (func_name === 'ease2back'||func_name==='shake') f=s;

				slot.params[ind].param=param;
				slot.params[ind].s=s;
				slot.params[ind].f=f;
				slot.params[ind].d=d;
				slot.params[ind].func=func;
				ind++;

				//фиксируем начальное значение параметра
				obj[param]=s;
			}

			return new Promise(resolve=>{
				slot.p_resolve = resolve;
			});
		}

		console.log("Кончились слоты анимации");

		//сразу записываем конечные параметры анимации
		for (let param in params)
			obj[param]=params[param][1];
		obj.visible=vis_on_end;
		obj.alpha = 1;
		obj.ready=true;


	},

	process () {

		for (var i = 0; i < this.slots.length; i++) {
			const slot=this.slots[i];
			const obj=slot.obj;
			if (slot.on) {

				slot.progress+=slot.speed;

				for (let i=0;i<slot.params_num;i++){

					const param_data=slot.params[i];
					const param=param_data.param;
					const s=param_data.s;
					const d=param_data.d;
					const func=param_data.func;
					slot.obj[param]=s+d*func(slot.progress);
				}

				//если анимация завершилась то удаляем слот
				if (slot.progress>=0.999) {

					//заносим конечные параметры
					for (let i=0;i<slot.params_num;i++){
						const param=slot.params[i].param;
						const f=slot.params[i].f;
						slot.obj[param]=f;
					}

					slot.obj.visible=slot.vis_on_end;
					if(!slot.vis_on_end) slot.obj.alpha=1;

					slot.obj.ready=true
					slot.p_resolve(1)
					slot.on = 0
				}
			}
		}
	}
}

sound = {
	
	on : 1,
	
	play(snd_res) {
		
		if (this.on === 0)
			return;
		
		if (!assets[snd_res])
			return;
		
		assets[snd_res].play();	
		
	},
	
	switch(){
		
		if (this.on){
			this.on=0;
			objects.pref_info.text=['Звуки отключены','Sounds is off'][LANG];
			
		} else{
			this.on=1;
			objects.pref_info.text=['Звуки включены','Sounds is on'][LANG];
		}
		anim2.add(objects.pref_info,{alpha:[0,1]}, false, 3,'easeBridge',false);		
		
	}
	
}

formatSeconds=function (seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

resize=function() {
    const vpw = window.innerWidth;  // Width of the viewport
    const vph = window.innerHeight; // Height of the viewport
    let nvw; // New game width
    let nvh; // New game height

    if (vph / vpw < M_HEIGHT / M_WIDTH) {
      nvh = vph;
      nvw = (nvh * M_WIDTH) / M_HEIGHT;
    } else {
      nvw = vpw;
      nvh = (nvw * M_HEIGHT) / M_WIDTH;
    }
    app.renderer.resize(nvw, nvh);
    app.stage.scale.set(nvw / M_WIDTH, nvh / M_HEIGHT);
}

main_loader={

	preload_assets:0,

	divide_texture(t,frame_w,frame_h, names){
		
		const frames_x=Math.floor(t.width/frame_w)
		const frames_y=Math.floor(t.height/frame_h)
			
		if (typeof(names)==='string'){
			assets[names]=[]
			let i=0
			for (let y=0;y<frames_y;y++){
				for (let x=0;x<frames_x;x++){
					const rect=new PIXI.Rectangle(x*frame_w, y*frame_h, frame_w, frame_h)
					assets[names][i]=new PIXI.Texture(t.baseTexture, rect)
					i++
				}
			}			
		}else{
			
			let i=0
			for (let y=0;y<frames_y;y++){
				for (let x=0;x<frames_x;x++){
					const rect=new PIXI.Rectangle(x*frame_w, y*frame_h, frame_w, frame_h)
					assets[names[i]]=new PIXI.Texture(t.baseTexture, rect)
					i++
				}
			}			
		}
	},
	
	async load1(){

		git_src=''

		const loader=new PIXI.Loader();

		loader.add('load_list',git_src+'load_list.txt');
		await new Promise(res=>loader.load(res))


		//добавляем из запускного листа загрузки
		const load_list=eval(loader.resources.load_list.data)
		for (let i = 0; i < load_list.length; i++)
			if (load_list[i].class==='sprite' || load_list[i].class==='image')
				loader.add(load_list[i].name, git_src+'res/RUS/' + load_list[i].name + '.' +  load_list[i].image_format);


		loader.add('mfont',git_src+'fonts/core_sans_ds/font.fnt');
		loader.add('mfont2',git_src+'fonts/core_sans_ds_shadow/font.fnt');
		loader.add('mfont3',COM_URL+'/fonts/harpseal_numbers_48f/f.fnt');
		loader.add("m3_font", COM_URL+"/fonts/bahnschrift48s/f.fnt");
		loader.add('snap1','snap1.mp3');
		loader.add('snap2','snap2.mp3');
		loader.add('bonus','bonus.mp3');
		loader.add('puzzle_complete','puzzle_complete.mp3');
		loader.add('tile_bcg','res/tile_bcg.jpg');
		loader.add('fruits_pack','res/img_packs/fruits_pack.png');
		loader.add('donuts_pack','res/img_packs/donuts_pack.png');
		loader.add('halloween_pack','res/img_packs/halloween_pack.png');
		loader.add('other_pack','res/img_packs/other_pack.png');
		loader.add('space_pack','res/img_packs/space_pack.png');
		loader.add('other2_pack','res/img_packs/other2_pack.png');
		loader.add('switchLev','switchLev.mp3');
		loader.add('levStart','levStart.mp3');
		loader.add('click','click.mp3');


		//загружаем
		await new Promise(res=>loader.load(res))

		//переносим все в ассеты
		for (const res_name in loader.resources){
			const res=loader.resources[res_name];
			assets[res_name]=res.texture||res.sound||res.data;
		}

		this.divide_texture(assets.fruits_pack,180,180,'fruits_pack')
		this.divide_texture(assets.donuts_pack,180,180,'donuts_pack')
		this.divide_texture(assets.halloween_pack,180,180,'halloween_pack')
		this.divide_texture(assets.other_pack,180,180,'other_pack')
		this.divide_texture(assets.space_pack,180,180,'space_pack')
		this.divide_texture(assets.other2_pack,180,180,'other2_pack')

		//создаем спрайты и массивы спрайтов и запускаем первую часть кода
		for (var i = 0; i < load_list.length; i++) {
			const obj_class = load_list[i].class;
			const obj_name = load_list[i].name;
			console.log('Processing: ' + obj_name)

			switch (obj_class) {
			case "sprite":
				objects[obj_name] = new PIXI.Sprite(assets[obj_name]);
				eval(load_list[i].code0);
				break;

			case "block":
				if (obj_name==='cells')
					console.log(load_list[i].code)
				eval(load_list[i].code0);
				break;

			case "cont":
				eval(load_list[i].code0);
				break;

			case "array":
				var a_size=load_list[i].size;
				objects[obj_name]=[];
				for (var n=0;n<a_size;n++)
					eval(load_list[i].code0);
				break;
			}
		}

		//обрабатываем вторую часть кода в объектах
		for (var i = 0; i < load_list.length; i++) {
			const obj_class = load_list[i].class;
			const obj_name = load_list[i].name;
			console.log('Processing: ' + obj_name)


			switch (obj_class) {
			case "sprite":
				eval(load_list[i].code1);
				break;

			case "block":
				eval(load_list[i].code1);
				break;

			case "cont":
				eval(load_list[i].code1);
				break;

			case "array":
				var a_size=load_list[i].size;
					for (var n=0;n<a_size;n++)
						eval(load_list[i].code1);	;
				break;
			}
		}



	},

	async load2(){

		//подпапка с ресурсами
		const lang_pack = ['RUS','ENG'][LANG];

		const bundle=[];

		const loader=new PIXI.Loader();

		loader.add('init_load_list',git_src+'load_list.txt');
		await new Promise(res=>loader.load(res))

		//добавляем из запускного листа загрузки
		load_list=eval(loader.resources.init_load_list.data)

		//добавляем из основного листа загрузки
		for (let i = 0; i < load_list.length; i++)
			if (load_list[i].class==='sprite' || load_list[i].class==='image')
				loader.add(load_list[i].name, git_src+'res/'+lang_pack + '/' + load_list[i].name + "." +  load_list[i].image_format);

		//ждем загрузки
		await new Promise(res=>loader.load(res))

		//переносим все в ассеты
		for (const res_name in loader.resources){
			const res=loader.resources[res_name];
			assets[res_name]=res.texture||res.sound||res.data;
		}
		
		
		//создаем спрайты и массивы спрайтов и запускаем первую часть кода
		const main_load_list=eval(assets.main_load_list);
		for (let i = 0; i < main_load_list.length; i++) {
			const obj_class = main_load_list[i].class;
			const obj_name = main_load_list[i].name;
			console.log('Processing: ' + obj_name)

			switch (obj_class) {
			case "sprite":
				objects[obj_name] = new PIXI.Sprite(assets[obj_name]);
				eval(main_load_list[i].code0);
				break;

			case "block":
				if (obj_name==='cells')
					console.log(main_load_list[i].code)
				eval(main_load_list[i].code0);
				break;

			case "cont":
				eval(main_load_list[i].code0);
				break;

			case "array":
				var a_size=main_load_list[i].size;
				objects[obj_name]=[];
				for (var n=0;n<a_size;n++)
					eval(main_load_list[i].code0);
				break;
			}
		}

		//обрабатываем вторую часть кода в объектах
		for (let i = 0; i < main_load_list.length; i++) {
			const obj_class = main_load_list[i].class;
			const obj_name = main_load_list[i].name;
			console.log('Processing: ' + obj_name)


			switch (obj_class) {
			case "sprite":
				eval(main_load_list[i].code1);
				break;

			case "block":
				eval(main_load_list[i].code1);
				break;

			case "cont":
				eval(main_load_list[i].code1);
				break;

			case "array":
				var a_size=main_load_list[i].size;
					for (var n=0;n<a_size;n++)
						eval(main_load_list[i].code1);	;
				break;
			}
		}


	}

}

class puzzle_block_class extends PIXI.Container{

	constructor(w,h){

		super()
		this.gy=0
		this.gx=0

		this.id=0
		this.index=0

		this.compositionInd=-1

		this.m_cells=[]
		for (let i=0;i<5;i++){			
			const s=new PIXI.Sprite()
			s.visible=false
			s.interactive=true
			s.pointerdown=puzzle.block_down.bind(this)
			s.pointerup=puzzle.block_up.bind(puzzle)
			this.m_cells.push(s)
		}

		this.overlay=new PIXI.Graphics()
		//this.overlay.visible=false

		this.frame=new PIXI.Graphics()
		this.frame.width=1
		this.frame.height=1
		this.frame.x=0
		this.frame.y=0

		this.visible=false

		this.addChild(...this.m_cells,this.overlay,this.frame)
	}

}

soft_placer={

	area:[],
	area_w:0,
	area_h:0,

	run(){		
		
		const hor_cells_fit=Math.floor(M_WIDTH/CELL_ON_STAGE_SIZE)
		const ver_cells_fit=Math.floor((M_HEIGHT-40)/CELL_ON_STAGE_SIZE)

		const vis_blocks=objects.puzzle_blocks.filter(b=>b.visible===true)

		for (let v=0;v<3000;v++){

			this.area=Array(ver_cells_fit).fill('').map(() => Array(hor_cells_fit).fill(''))
			this.area.w=hor_cells_fit
			this.area.h=ver_cells_fit

			let blocks_added=0
			for (let i=0;i<500;i++){

				const sy=irnd(2,ver_cells_fit-2)
				const sx=irnd(0,hor_cells_fit-2)
				const block=vis_blocks[blocks_added]

				const valid=this.check_block(sy,sx,block,this.area)

				if (valid){
					this.add_block_to_area(sy,sx,block,this.area)
					block.gy=sy
					block.gx=sx
					blocks_added++
				}

				if (blocks_added===vis_blocks.length){
					console.log('SOFT PLACER all_completed, step:',v)
					return this.area
				}
			}
		}

		return 0

	},

	check_block(sy,sx,block, area){

		const all_dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]

		//пытаемся разместить фигуру
		const pnts=figures[block.id]
		for (let pnt of pnts){

			const ty=sy+pnt[0]
			const tx=sx+pnt[1]

			if (ty>area.h-1||tx>area.w-1) return 0

			const tar_point=area[ty][tx]
			if (tar_point!=='') return 0

			//проверяем соседей
			for (const dir of dirs){

				const my=sy+pnt[0]+dir[0]
				const mx=sx+pnt[1]+dir[1]

				//проверяем можно ли обращаться к area
				if (my>=0&&mx>=0&&my<area.h&&mx<area.w){

					if (area[my][mx]!=='')
						return 0
				}
			}
		}

		return 1

	},

	add_block_to_area(sy,sx,block,area){

		//размещаем фигуру
		const pnts=figures[block.id]
		for (let pnt of pnts){

			const ty=sy+pnt[0]
			const tx=sx+pnt[1]

			area[ty][tx]=block.ind

		}

	}

}

timeBoost={
	
	activate(){
		
		objects.timeBoostCont.visible=true
		
	},
	
	closeBtnDown(){
		
		objects.timeBoostCont.visible=false

	}
	
	
	
}

puzzleDataMaker={
		
	/*
	this code breaks quad of WxH size
	and then fill it with figures (puzzle blocks)
	and returns data
	*/
	
	get(w,h){
		
		for (let m=1;m<1000;m++){

			const area = Array(h).fill(0).map(() => Array(w).fill(0))
			area.w=w
			area.h=h

			let sy=0
			let sx=0
			let figure_to_place=0
			let figure_id=0
			let f_num=1

			let figures_data=[]
			let zeroes_num=999

			//пытаемся разместить случайную фигуру
			for (k=0;k<3000;k++){
				figure_id=irnd(0,figures.length-1)
				figure_to_place=figures[figure_id]
				sy=irnd(0,h-1)
				sx=irnd(0,w-1)

				//проверяем фигуру
				const check=this.check_figure(sy,sx,figure_to_place,area,f_num)

				//если подошло то размещаем фигуру на поле
				if (check) {
					this.add_figure_to_area(sy,sx,figure_to_place,area,f_num,figures_data,figure_id)
					f_num++
					//считаем нули
					zeroes_num=this.count_zeroes(area)

					if(zeroes_num<5){

						this.try_fill_zeros(area,figures_data)
						const post_zeros_num=this.count_zeroes(area)
						if (post_zeros_num===0){
							console.log(area)
							return figures_data
						}
						break
					}
				}
			}
		}
		alert('Не получилось разместить фигуры!')
		
	},
	
	check_figure(sy,sx,figure, area,i){

		//пытаемся разместить фигуру
		for (let point of figure){

			const ty=sy+point[0]
			const tx=sx+point[1]

			if (ty>area.h-1||tx>area.w-1) return 0

			const tar_point=area[ty][tx]
			if (tar_point) return 0

		}

		return 1

	},

	add_figure_to_area(sy,sx,figure,area,i,figures_data,figure_id){

		//размещаем фигуру
		figures_data[i]={data:[],id:figure_id}
		const figure_data=figures_data[i]

		figure_data.y=sy
		figure_data.x=sx

		for (let point of figure){
			const ty=sy+point[0]
			const tx=sx+point[1]
			figure_data.data.push([ty,tx])

			area[ty][tx]=i
		}

	},
	
	count_zeroes(area){

		let num=0
		for (let y=0;y<area.h;y++){
			for (let x=0;x<area.w;x++){

				cur_point=area[y][x]
				if (cur_point===0)
					num++
			}
		}

		return num

	},
	
	try_append_zero(area,figures_data,zero_nb_id,z_pnt){


		//проверяем можно ли добавить данную клетку к nb_id
		const figure_data=JSON.parse(JSON.stringify(figures_data[zero_nb_id]))
		figure_data.data.push([z_pnt[0],z_pnt[1]])

		//проверяем новую фигуру на валидность
		let minx=999
		let miny=999
		for (let pnt of figure_data.data){
			miny=Math.min(miny,pnt[0])
			minx=Math.min(minx,pnt[1])
		}

		//обновляем данные фигуры (нормализация к началу)
		for (let pnt of figure_data.data){
			pnt[0]-=miny
			pnt[1]-=minx
		}

		//ищем есть ли такая фигура в базе
		const valid_figure_id=this.check_figure_is_valid(figure_data)
		if (valid_figure_id!==999){
			figures_data[zero_nb_id].data.push(z_pnt)
			figures_data[zero_nb_id].id=valid_figure_id

			//новые координаты начала
			figures_data[zero_nb_id].y=miny
			figures_data[zero_nb_id].x=minx

			area[z_pnt[0]][z_pnt[1]]=zero_nb_id
			return 1
		}

		return 0


	},
	
	try_fill_zero(area,figures_data,z_pnt){

		//соседи к которым можно привязать пустую клетку
		const zero_nb_ids=[]

		for (let dir of dirs){

			const ty=z_pnt[0]+dir[0]
			const tx=z_pnt[1]+dir[1]
			if (ty>=0&&ty<area.h&&tx>=0&&tx<area.w){
				const nb_id=area[ty][tx]
				if(!zero_nb_ids.includes(nb_id) && nb_id>0)
					zero_nb_ids.push(nb_id)
			}
		}

		for (let zero_nb_id of zero_nb_ids){
			const res=this.try_append_zero(area,figures_data,zero_nb_id,z_pnt)
			if(res) return
		}
	},

	try_fill_zeros(area, figures_data){

		//делаем список пустот
		let zeros=[]
		for (let y=0;y<area.h;y++){
			for (let x=0;x<area.w;x++){

				cur_point=area[y][x]
				if (cur_point===0)
					zeros.push([y,x])
			}
		}

		for (let z_pnt of zeros){
			this.try_fill_zero(area,figures_data,z_pnt)
		}

	},

	check_figure_is_valid(figure_data){

		let i=0
		for (let i=0;i<figures.length;i++){

			const tar_figure_data=figures[i]

			if (tar_figure_data.length!==figure_data.data.length)
				continue

			const sorted1 = [...tar_figure_data].sort((a, b) => a[1] - b[1] || a[0] - b[0])
			const sorted2 = [...figure_data.data].sort((a, b) => a[1] - b[1] || a[0] - b[0])

			if (JSON.stringify(sorted1) !== JSON.stringify(sorted2))
				continue

			return i

		}

		return 999
	},


}

puzzle={

	on:0,
	z:0,
	fig_ind_area:[],
	cell_ind_area:[],
	blocks_num:0,
	w:0,
	h:0,
	seconds:0,
	curImage:0,
	next_btn_res:0,
	tar_progress:0,
	cur_progress:0,
	bonus_level:0,
	cur_stars:0,
	comboHeaderTimer:0,
	bcg_g:new PIXI.Graphics(),
	icons_obj_arr:[],
	img_pack:'',
	secondsTotal:300,
	secondsLeft:300,
	noMistakeRow:0,
	prvTm:0,
	
	async activate(worldIndex){	
		
		this.on=1
		const worldData=worldsData[worldIndex]
		const picsInWorld=worldData.pics.length
		const picIndex=worldData.comp||0

		let picId=worldData.pics[picIndex]
		if (picIndex>=worldData.pics.length)
			picId=hf.randIntInc(worldData.pics[0],worldData.pics[1])
				
		const theme=worldData.theme
		const imgName=theme+''+picId
		const conf=worldData.conf
		
		if (!puzzleImages[imgName])
			puzzleImages[imgName]=await loadTextureFromUrl(`images/${theme}/${picId}.jpg`)
		
		this.curImage=puzzleImages[imgName]
		
		this.draw(conf)

		sound.play('levStart')

		objects.puzzle_cont.visible=true
		
		//прогресс
		this.cur_progress=0
		this.tar_progress=0
		this.tar_stars=my_data.stars
		
		objects.t_header_stars_num.text=my_data.stars
		
		objects.puzzle_cont.scale_xy=1			
		anim3.add(objects.header_cont,{y:[-200,objects.header_cont.sy,'linear']}, true, 1)
		anim3.add(objects.puzzleFooterCont,{y:[800,objects.puzzleFooterCont.sy,'linear']}, true, 1)
		
		some_process.puzzle=this.process.bind(this)
		
		objects.bcg.pointermove=puzzle.mouse_move.bind(puzzle);
		
		//начальные значение прогресса
		objects.completeProgresBar.x=objects.completeProgresBar.sx-125
		objects.tComplete.text='0%'
		
		this.setTimer(120)
	},
	
	setTimer(sec){
		
		this.secondsTotal=sec
		this.secondsLeft=sec
		objects.timerProgresBar.x=objects.timerProgresBar.sx
		objects.tTimer.text=formatSeconds(this.secondsLeft)
		
	},
	
	boostMin(min){
		this.secondsLeft+=min*60
		this.secondsTotal+=min*60
		objects.timerProgresBar.x=objects.timerProgresBar.sx
		objects.tTimer.text=formatSeconds(this.secondsLeft)
	},
	
	process(){
		
		const d=this.tar_progress-this.cur_progress
		if (d>0){
			this.cur_progress+=0.025
			objects.completeProgresBar.x=objects.completeProgresBar.sx-125*(1-this.cur_progress)
			objects.tComplete.text=Math.round(this.cur_progress*100)+'%'
		}
		
		const d_stars=this.tar_stars-my_data.stars
		if (d_stars>0){
			my_data.stars+=0.25
			objects.t_header_stars_num.text=Math.round(my_data.stars)
		}

		const tm=Date.now();
		if (this.on&&(tm-this.prvTm>1000)){
			this.secondsLeft--
			objects.tTimer.text=formatSeconds(this.secondsLeft)			
			objects.timerProgresBar.x=objects.timerProgresBar.sx-90*(1-this.secondsLeft/this.secondsTotal)
			this.prvTm=tm
			
			if (this.secondsLeft%10===0)
				anim3.add(objects.timerIcon,{angle:[0,10,'shake']}, true, 0.5)
			
			if (this.secondsLeft<=0)
				this.closeTimeout()
			
		}
		
		
	},
	
	update_progress(){
		
		const pieces_num=this.get_pieces_num()
		this.tar_progress=1-(pieces_num-1)/(this.blocks_num-1)
	},
	
	form_sec(seconds) {

		const hours = Math.floor(seconds / 3600);
		const minutes = Math.floor((seconds % 3600) / 60);
		const remainingSeconds = Math.floor(seconds % 60);

		// Format with leading zeros
		const formattedMinutes = minutes.toString().padStart(2, '0');
		const formattedSeconds = remainingSeconds.toString().padStart(2, '0');


		if (hours === 0) {
			return `${formattedMinutes}:${formattedSeconds}`;
		} else {
			const formattedHours = hours.toString().padStart(2, '0');
			return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
		}
	},
		
	async show_icons_overlay(){
		
		objects.icons_pool.forEach(i=>i.visible=false)
		
		const [y,x]=this.get_true_pos()
		
		for (const obj of this.icons_obj_arr){
			
			const icon=objects.icons_pool.find(i=>!i.visible)
			if(!icon) continue
			icon.x=x+obj.x*300/800
			icon.y=y+obj.y*300/800
			icon.texture=this.img_pack[obj.icon_ind]
			icon.width=obj.size*300/800
			icon.height=obj.size*300/800
			icon.angle=obj.angle
			icon.visible=true
		}
		
		
		this.bcg_g.clear()
		this.bcg_g.beginFill(0xffaabb)
		this.bcg_g.drawRect(0,0,800,800)
		this.bcg_g.endFill()
		app.renderer.render(this.bcg_g,{renderTexture:this.rt})

		//await anim3.add(objects.puzzle_cont,{alpha:[1,0,'linear']}, false, 3)
		
		for (const icon of objects.icons_pool){
			if (!icon.visible) continue
			await anim3.wait(0.5)
			anim3.add(icon,{x:[icon.x,31,'linear'],y:[icon.y,17,'linear'],rotation:[icon.rotation,icon.rotation+5,'linear']}, false, 1)
		}
		
		await anim3.wait(2)
		
	},
	
	make_random_img(){
		
		this.rt_spr.anchor.set(0.5,0.5)
		
		this.bcg_g.clear()
		this.bcg_g.beginFill(0xaaaaff	)
		this.bcg_g.drawRect(0,0,800,800)
		this.bcg_g.endFill()
		app.renderer.render(this.bcg_g,{renderTexture:this.rt})
		
		this.icons_obj_arr=[]
		
		for (let i=0;i<500;i++){			
			
			const rnd_x=irnd(0,800)
			const rnd_y=irnd(0,800)
			const rnd_size=irnd(180,300)
			const r=rnd_size*0.4

			if (rnd_x<r||rnd_x>800-r||rnd_y<r||rnd_y>800-r)
				continue
			
			//проверяем с существующими объектами
			let intersect=0
			for (const obj of this.icons_obj_arr){
				
				const dx=obj.x-rnd_x
				const dy=obj.y-rnd_y
				const d=Math.sqrt(dx*dx+dy*dy)
				const min_d=r+obj.r
				if (d<min_d){
					intersect=1
					break
				}			
			}
			if(intersect)
				continue
			
			this.icons_obj_arr.push({x:rnd_x,y:rnd_y,size:rnd_size,r})

		}
		
		
		//размещаем по найденным позициям
		this.img_pack=assets.other2_pack
		for (const obj of this.icons_obj_arr){
			
			const icon_ind=irnd(0,this.img_pack.length-1)
			obj.icon_ind=icon_ind
			this.rt_spr.texture=this.img_pack[icon_ind]
			this.rt_spr.x=obj.x
			this.rt_spr.y=obj.y
			this.rt_spr.angle=irnd(0,360)
			obj.angle=this.rt_spr.angle
			this.rt_spr.width=obj.size
			this.rt_spr.height=obj.size			
			app.renderer.render(this.rt_spr,{renderTexture:this.rt,clear:false})
		}
		
		
		this.curImage=this.rt
		
		
		
	},

	get_size(figure_id){

		let w=0
		let h=0

		//определяем размеры фигурки
		const figure=figures[figure_id]
		for (let pnt of figure){
			w=Math.max(pnt[1]+1,w)
			h=Math.max(pnt[0]+1,h)
		}

		return [w,h]

	},

	timeBoostBtnDown(){
		
		if (anim3.any_on()) return
		if (objects.timeBoostCont.visible) return
		timeBoost.activate()
		
	},

	prefBtnDown(){
		
		
	},
	
	hintBtnDown(){
		
		this.getHint()
		
	},

	search_lines(lines){
		
		//выбирем начальную точку, которая не должна быть анклавом

		let out_line=[999,999]
		
		for (const line of lines){		
			if (line[0]<out_line[0])
				out_line=line
		}
		
		let cur_pnt_y=out_line[0]
		let cur_pnt_x=out_line[1]
		let sy=cur_pnt_y
		let sx=cur_pnt_x
		
		const poly=[]
		const checked_lines=[]
		
		for(let z=0;z<100;z++){
			
			if (lines.length===checked_lines.length){
				return poly
			}

			for (line of lines){

				
				//если заново достигли начальной линии
				if (checked_lines.includes(line)){
					continue
				}

				if (line[0]===cur_pnt_y&&line[1]===cur_pnt_x){
					poly.push(line[3],line[2])
					cur_pnt_y=line[2]
					cur_pnt_x=line[3]
					
					if (cur_pnt_x===sx&&cur_pnt_y===sy)
						return poly
					
					checked_lines.push(line)
					break
				}

				if (line[2]===cur_pnt_y&&line[3]===cur_pnt_x){
					poly.push(line[1],line[0])
					cur_pnt_y=line[0]
					cur_pnt_x=line[1]
					
					if (cur_pnt_x===sx&&cur_pnt_y===sy)
						return poly
					
					checked_lines.push(line)
					break
				}
			}
		}
	},

	place_block_to_grid(block){

		//это может быть снап форма
		if (block.ind===undefined){
			block.y = block.gy * CELL_ON_STAGE_SIZE
			block.x = block.gx * CELL_ON_STAGE_SIZE		
		}else{
			const cy=block.y
			const cx=block.x
			const ty=block.gy * CELL_ON_STAGE_SIZE
			const tx=block.gx * CELL_ON_STAGE_SIZE
			anim3.add(block,{x:[cx,tx,'linear'],y:[cy,ty,'linear']}, true, 0.1)
			objects.puzzle_shadows[block.ind].y=ty+5
			objects.puzzle_shadows[block.ind].x=tx+5		
		}

	},
		
	getHint(){
			
		const visBlocks=objects.puzzle_blocks.filter(b=>b.visible)
		const randVisBlock=visBlocks[hf.randIntInc(0,visBlocks.length-1)]
		
		let comp1=[randVisBlock.ind]
		if (randVisBlock.compositionInd>-1)
			comp1=compositions[randVisBlock.compositionInd]
		
		//ищем другую фигуру/композицию не принадлежащую текущей композиции
		for (const figIndex of comp1){
			
			const block=objects.puzzle_blocks[figIndex]
			for (const cell of block.conn){
				for (connData of cell){
					
					const fig_ind=connData.fig_ind					
					
					const block2=objects.puzzle_blocks[fig_ind]
					const block2compIndex=objects.puzzle_blocks[fig_ind].compositionInd
					const comp2=block2compIndex===-1?[fig_ind]:compositions[block2compIndex]	
					
					//две композиции не должны содержать одинаковый блок
					const shareNumber = comp1.some(number => comp2.includes(number));
					
					if (!shareNumber){						
						this.hl_shape(comp1,2)	
						this.hl_shape(comp2,2)	
						return
					}					
				}		
			}
		}
	
	},
		
	async fallBlockFromTop(block){

		//это может быть снап форма
		if (block.ind===undefined){
			block.y = block.gy * CELL_ON_STAGE_SIZE
			block.x = block.gx * CELL_ON_STAGE_SIZE		
		}else{
			const cy=block.y
			const cx=block.x
			const ty=block.gy * CELL_ON_STAGE_SIZE
			const tx=block.gx * CELL_ON_STAGE_SIZE
			block.x=tx
			objects.puzzle_shadows[block.ind].y=ty+5
			objects.puzzle_shadows[block.ind].x=tx+5	
			
			await anim3.add(block,{y:[-300,ty,'linear']}, true, 0.3)
			objects.puzzle_shadows[block.ind].visible=true
	
		}

	},

	get_comp_size(comp){

		let miny=9999
		let minx=9999
		let maxx=-9999
		let maxy=-9999

		//делаем узлы
		for (let ind of comp){

			const block=objects.puzzle_blocks[ind]


			for (let pnt of figures[block.id]){

				const y=block.y
				const x=block.x

				if (y<miny) miny=y
				if (x<minx) minx=x

				const y2=block.y+block.bcg.height
				const x2=block.x+block.bcg.width

				if (y2>maxy) maxy=y2
				if (x2>maxx) maxx=x2

			}
		}


		return [
			minx,
			maxx,
			miny,
			maxy
		]

	},

	get_true_pos(){

		let minx=9999
		let miny=9999

		for (let i=0;i<objects.puzzle_blocks.length;i++){

			const block=objects.puzzle_blocks[i]
			if (!block.visible) continue

			minx=Math.min(minx,block.x)
			miny=Math.min(miny,block.y)
		}

		return [miny,minx]

	},

	async exitDown(){
		
		await this.close()
		main_menu.activate(0)
		
	},
	
	gameFinNextBtnDown(){
		
		this.switchToNextPic()
		
	},

	async switchToNextPic(){
		
		anim3.add(objects.header_cont,{y:[objects.header_cont.y,-200,'linear']}, false, 0.4)
		anim3.add(objects.gameFinFooterCont,{y:[objects.gameFinFooterCont.y,800,'linear']}, false, 0.4)
		anim3.add(objects.complete_icon_cont,{x:[objects.complete_icon_cont.x,objects.complete_icon_cont.x-500,'linear'],y:[objects.complete_icon_cont.y,objects.complete_icon_cont.y-150,'linear']}, false, 0.4)
		await anim3.add(objects.puzzle_cont,{x:[objects.puzzle_cont.x,-500,'linear'],angle:[objects.puzzle_cont.angle,objects.puzzle_cont.angle-50,'linear']}, true, 0.5)
		this.activate(main_menu.selectedWorld)
		
	},

	async close_puzzle(){

		this.on=0

		const [y,x]=this.get_true_pos()

		const dy=y-objects.puzzle_cont.y
		const dx=x-objects.puzzle_cont.x

		objects.puzzle_cont.pivot.y=this.h*CELL_ON_STAGE_SIZE*0.5+y
		objects.puzzle_cont.pivot.x=this.w*CELL_ON_STAGE_SIZE*0.5+x

		objects.puzzle_cont.y=objects.puzzle_cont.sy+this.h*CELL_ON_STAGE_SIZE*0.5+y
		objects.puzzle_cont.x=objects.puzzle_cont.sx+this.w*CELL_ON_STAGE_SIZE*0.5+x

		const sy=objects.puzzle_cont.y
		const sx=objects.puzzle_cont.x
		
		const ty=370
		const tx=225
		
		const tar_scale=400/this.w/CELL_ON_STAGE_SIZE
				
		sound.play('puzzle_complete')
		
		anim3.add(objects.puzzleFooterCont,{y:[objects.puzzleFooterCont.y,800,'linear']}, false, 1)
		
		
		//await anim3.wait(3)
		//this.show_icons_overlay()
		await anim3.add(objects.puzzle_cont,{scale_xy:[1,tar_scale,'easeOutBack'],x:[sx,tx,'linear'],y:[sy,ty,'linear'],angle:[0,10,'linear']}, true, 1.5)
		
		objects.bliqueMask.x=objects.puzzle_cont.x
		objects.bliqueMask.y=objects.puzzle_cont.y
		objects.bliqueMask.width=400
		objects.bliqueMask.height=400
		objects.bliqueMask.pivot.x=200
		objects.bliqueMask.pivot.y=200
		objects.bliqueMask.rotation=objects.puzzle_cont.rotation
		objects.blique.angle=30
		await anim3.add(objects.blique,{x:[100,700,'linear'],alpha:[1,0.5,'linear']}, false, 0.7)
				
		objects.complete_icon_cont.x=objects.complete_icon_cont.sx
		objects.complete_icon_cont.y=objects.complete_icon_cont.sy
		objects.complete_icon_cont.visible=true
		objects.complete_icon_mask.height=0
		await anim3.add(objects.complete_icon_mask,{height:[0,70,'linear']}, true, 1)		
		
		//counting completed levels
		const curWorldData=worldsData[main_menu.selectedWorld]
		curWorldData.comp=Math.min((curWorldData.comp ?? 0) + 1,curWorldData.pics.length)
				
		
		//PREPARING AND SHOWING FOOTER----------------------------------------------------
		const completed=worldsData[main_menu.selectedWorld].comp
		const totalPics=worldsData[main_menu.selectedWorld].pics.length
		const worldComplete=completed===totalPics
		objects.gameFinNextBtn.visible=!worldComplete
		objects.gameFinBackBtn.x=worldComplete?225:objects.gameFinBackBtn.sx
		
		objects.gameFinT1.visible=false
		objects.gameFinT2.visible=false
		objects.gameFinT1.text=`Коллекция №${main_menu.selectedWorld+1}`
		objects.gameFinT2.text=`завершено ${completed} из ${totalPics}`
		
		await anim3.add(objects.gameFinFooterCont,{y:[800,objects.gameFinFooterCont.sy,'linear']}, true, 0.5)
		anim3.add(objects.gameFinT1,{alpha:[0,1,'linear']}, true, 0.5)
		anim3.add(objects.gameFinT2,{alpha:[0,1,'linear']}, true, 0.5)
		
		
		//assign pointerdown event to button
		objects.puzzle_next_btn.pointerdown=function(){sound.play('click');puzzle.next_btn_res(1)}
		await new Promise(res=>{
			this.next_btn_res=res			
		})
		
		this.close()
		main_menu.activate(1)

	},
	
	async closeTimeout(){
		
		
		this.releaseAll()
		this.on=0
		const res=await new Promise(r=>{			
			loseDlg.activate(r)					
		})
		
		
		if (res==='ok'){
			this.close()
			main_menu.activate(0)			
		}
		
		if (res==='resume'){
			this.setTimer(30)
			this.on=1		
		}
		
	},
	
	get_pieces_num(){
		
		const u_blocks = new Set();
		
		for (let i=0;i<this.blocks_num;i++){
			const block=objects.puzzle_blocks[i]
			if (block.compositionInd>=0){
				u_blocks.add(block.compositionInd)
			}else{
				 u_blocks.add(Symbol())
			}

		}		
		return u_blocks.size
		
	},

	async draw(conf){

		//setting cell size
		CELL_ON_STAGE_SIZE={3:50,4:48,5:50,6:44,7:42,8:38,9:32}[conf]

		//размер поля в ячейках
		const [w_total,h_total]=[conf,conf]
		this.w=w_total
		this.h=h_total

		//восстанавливаем положение паззла
		objects.puzzle_cont.visible=true
		objects.puzzle_cont.pivot.y=0
		objects.puzzle_cont.pivot.x=0
		objects.puzzle_cont.alpha=1
		objects.puzzle_cont.angle=0
		objects.puzzle_cont.y=objects.puzzle_cont.sy
		objects.puzzle_cont.x=objects.puzzle_cont.sx
		objects.puzzle_cont.scale_xy=1
		objects.puzzle_blocks.forEach(b=>{
			b.visible=false
			b.overlay.visible=false
			b.compositionInd=-1
			b.m_cells.forEach(m=>m.visible=false)
		})
		objects.puzzle_shadows.forEach(b=>{
			b.visible=false
		})

		compositions=[]

		const CELL_ON_IMAGE_SIZE=Math.floor(IMG_SIZE/w_total)

		let i=0

		const puzzle_data=puzzleDataMaker.get(w_total,h_total)
		console.log(puzzle_data)

		//информация о целевом поле
		this.area_data=[]
		for (let y=0;y<h_total;y++){
			this.area_data.push([])
			for (let x=0;x<w_total;x++)
				this.area_data[y].push({fig_ind:0,cell_ind:0})
		}

		//вырезаем участки искомого изображения
		for (const block_data of puzzle_data){

			if(!block_data) continue

			const id=block_data.id
			const figure=figures[id]
			const sy=block_data.y
			const sx=block_data.x
			const block=objects.puzzle_blocks[i]
			const m_cells=block.m_cells
			const shadow=objects.puzzle_shadows[i]

			//определяем размеры фигуры в у.е.
			const [figure_width,figure_height]=this.get_size(id)

			shadow.clear()
			shadow.beginFill(0x333333);

			//рисуем фигуру по ячейкам
			let p=0
			for (let pnt of figure){

				const y=pnt[0]
				const x=pnt[1]
				
				//вырезаем кусок текстуры
				const t=new PIXI.Texture(this.curImage.baseTexture,new PIXI.Rectangle((sx+x)*CELL_ON_IMAGE_SIZE,(sy+y)*CELL_ON_IMAGE_SIZE,CELL_ON_IMAGE_SIZE,CELL_ON_IMAGE_SIZE))


				const cell=this.area_data[sy+y][sx+x]
				cell.fig_ind=i
				cell.cell_ind=p
				
				m_cells[p].texture=t
				m_cells[p].y=y*CELL_ON_STAGE_SIZE
				m_cells[p].x=x*CELL_ON_STAGE_SIZE
				m_cells[p].visible=true
				m_cells[p].width=CELL_ON_STAGE_SIZE
				m_cells[p].height=CELL_ON_STAGE_SIZE

				shadow.drawRect(x*CELL_ON_STAGE_SIZE, y*CELL_ON_STAGE_SIZE, CELL_ON_STAGE_SIZE, CELL_ON_STAGE_SIZE)
				p++
			}

			shadow.endFill()

			//запоминаем параметры блока
			block.id=id
			block.ind=i
			block.visible=true
			block.sy=sy
			block.sx=sx
			block.y=-450

			//вычисляем и рисуем обводку
			this.draw_comp_frame([i])

			i++
		}

		this.blocks_num=i
		this.fill_connect_info(i,w_total,h_total)

		//размещаем аккуратно блоки
		soft_placer.run()
		for (let i=0;i<this.blocks_num;i++){
			const block=objects.puzzle_blocks[i]
			await anim3.wait(0.1)
			puzzle.fallBlockFromTop(block)

		}
		
		this.update_progress()

	},

	send_composition_to_front(block_ids){

		//console.log('SENT_TO_FRONT',block_ids)
		let min_z=999999
		for (let ind of block_ids){
			const block=objects.puzzle_blocks[ind]
			min_z=Math.min(min_z,block.zIndex)
		}

		const z_shift=1+this.z-min_z
		for (let ind of block_ids){
			const block=objects.puzzle_blocks[ind]
			block.zIndex+=z_shift
			this.z=Math.max(this.z,block.zIndex)
		}
		objects.puzzle_cont.sortChildren()
	},

	get_figure_cell_pos(fig_ind, cell_ind){

		const figure=objects.puzzle_blocks[fig_ind]
		const cell_data=figures[figure.id][cell_ind]
		const ty=figure.gy+cell_data[0]
		const tx=figure.gx+cell_data[1]
		return [ty,tx]

	},

	get_comp_start_pos(comp){
		
		let miny=9999
		let minx=9999
		for (let ind of comp){
			const block=objects.puzzle_blocks[ind]
			miny=Math.min(miny,block.gy)
			minx=Math.min(minx,block.gx)
		}
		
		return [miny,minx]
	
	},

	hl_shape(comp,time=0.5){
		

		//первый элемент в композиции - держатель общей обводки и оверлея
		const holder_block=objects.puzzle_blocks[comp[0]]
		
		holder_block.overlay.clear()
		holder_block.overlay.beginFill(0xffffff)
			
		//рисуем оверлей
		for (let ind of comp){

			const block=objects.puzzle_blocks[ind]
			for (let pnt of figures[block.id]){

				const y=block.gy+pnt[0]-holder_block.gy
				const x=block.gx+pnt[1]-holder_block.gx

				holder_block.overlay.drawRect(x*CELL_ON_STAGE_SIZE, y*CELL_ON_STAGE_SIZE, CELL_ON_STAGE_SIZE, CELL_ON_STAGE_SIZE)

			}
		}
		
		anim3.add(holder_block.overlay,{alpha:[0.75,0,'linear']}, false, time)
			
	},

	get_lines_from_comp(comp){
		
		//инициируем массив
		const nodes_area=Array(15).fill(0).map(()=>Array(15).fill(0))
		
		//определяем начало композишна
		const [miny,minx]=this.get_comp_start_pos(comp)
		
		//делаем узлы
		for (let ind of comp){

			const block=objects.puzzle_blocks[ind]
			for (let pnt of figures[block.id]){

				const y=block.gy+pnt[0]-miny
				const x=block.gx+pnt[1]-minx

				nodes_area[y][x]++
				nodes_area[y][x+1]++
				nodes_area[y+1][x+1]++
				nodes_area[y+1][x]++

			}
		}
		
		let start_point=0
		const h=nodes_area.length
		const w=nodes_area[0].length
		const lines=[]

		for (let y=0;y<h;y++){
			for (let x=0;x<w;x++){

				const cur_node=nodes_area[y][x]
				if (!start_point){
					if (cur_node==1||cur_node===3)
						start_point=[y,x]
				}else{
					if (cur_node==1||cur_node===3){
						lines.push([start_point[0],start_point[1],y,x])
						start_point=0
					}
				}
			}
		}

		for (let x=0;x<w;x++){
			for (let y=0;y<h;y++){

				const cur_node=nodes_area[y][x]
				if (!start_point){
					if (cur_node==1||cur_node===3)
						start_point=[y,x]
				}else{
					if (cur_node==1||cur_node===3){
						lines.push([start_point[0],start_point[1],y,x])
						start_point=0
					}
				}
			}
		}

		return lines
		
	},

	draw_comp_frame(comp){

		//первый элемент в композиции - держатель общей обводки и оверлея
		const holder_block=objects.puzzle_blocks[comp[0]]

		//убираем рамки у остальной композиции
		for (let i=1;i<comp.length;i++){
			const block=objects.puzzle_blocks[comp[i]]
			block.frame.visible=false
		}

		//вычисляем линии
		const lines=this.get_lines_from_comp(comp)
		
		//определяем начало композишна
		const [miny,minx]=this.get_comp_start_pos(comp)

		//разница между холдером и композицией
		const dy=miny-holder_block.gy
		const dx=minx-holder_block.gx

		holder_block.frame.clear()
		holder_block.frame.lineStyle({width:1.5,color:CELL_FRAME_COLOR,cap:'round'})
		//holder_block.frame.tint=0x333333
		for (const line of lines){

			const sty=line[0]+dy
			const stx=line[1]+dx
			const eny=line[2]+dy
			const enx=line[3]+dx

			holder_block.frame.moveTo(stx*CELL_ON_STAGE_SIZE, sty*CELL_ON_STAGE_SIZE)
			holder_block.frame.lineTo(enx*CELL_ON_STAGE_SIZE, eny*CELL_ON_STAGE_SIZE)
		}

		//обновляем z индекс
		const ind=holder_block.ind
		holder_block.frame.visible=true
		//puzzle.send_composition_to_front([ind])
		//objects.puzzle_cont.sortChildren()

	},

	fill_connect_info(i,w,h){

		//заполняем информацию о коннектах (фигурки к которым данный блок должен коннектится)
		const blocks_num=i
		for (let i=0;i<blocks_num;i++){

			const block=objects.puzzle_blocks[i]
			const pnts=figures[block.id]
			const sy=block.sy
			const sx=block.sx
			block.conn=[]

			p=0
			for (pnt of pnts){

				block.conn.push([])

				for (const dir of dirs){

					const ty=sy+pnt[0]+dir[0]
					const tx=sx+pnt[1]+dir[1]
					if (ty<0||tx<0||ty>=h||tx>=w) continue

					const cell_data=this.area_data[ty][tx]
					const tar_block_ind=cell_data.fig_ind
					if (tar_block_ind===i) continue

					block.conn[p].push({dy:dir[0],dx:dir[1],fig_ind:cell_data.fig_ind,cell_ind:cell_data.cell_ind})
				}

				p++
			}
		}
	},
	
	try_get_composition(drag_array){

		const comp=[...drag_array]
		let new_comp_flag=0
		for (const ind of drag_array){

			const block=objects.puzzle_blocks[ind]
			const cur_block_comp_ind=block.compositionInd
			const pnts_data=figures[block.id]
			const conn_data=block.conn

			let p=0
			for (cell of conn_data){

				for (const conn of cell){

					const fig_ind=conn.fig_ind
					const cell_ind=conn.cell_ind
					const ty=block.gy+pnts_data[p][0]+conn.dy
					const tx=block.gx+pnts_data[p][1]+conn.dx
					const tar_block=objects.puzzle_blocks[fig_ind]
					const tar_block_comp_ind=tar_block.compositionInd

					const [tar_y,tar_x]=puzzle.get_figure_cell_pos(fig_ind,cell_ind)

					if (ty===tar_y&&tx===tar_x&&!comp.includes(fig_ind)){

						if (tar_block_comp_ind>=0){
							comp.push(...compositions[tar_block_comp_ind])
						}else{
							comp.push(fig_ind)
						}
						new_comp_flag=1
					}
				}
				p++
			}
		}

		return [comp,new_comp_flag]

	},

	draw_snap_block(drag_array){
			
		const lines=this.get_lines_from_comp(drag_array)
		const [miny,minx]=puzzle.get_comp_start_pos(drag_array)
		const poly=this.search_lines(lines)
		
		objects.snap_shape.clear()
		objects.snap_shape.lineStyle({width:2,color:0xffffff,cap:'round'})
		objects.snap_shape.sy=objects.snap_shape.y=0
		objects.snap_shape.sx=objects.snap_shape.x=0
		
		for (let i=0;i<poly.length/2;i++){
			poly[i*2]=(poly[i*2]+minx)*CELL_ON_STAGE_SIZE
			poly[i*2+1]=(poly[i*2+1]+miny)*CELL_ON_STAGE_SIZE
		}
		
		objects.snap_shape.drawPolygon(poly)
		objects.snap_shape.endFill()
		
	},

	block_down(e){

		if (anim3.any_on()){		
			//return
		}

		if (!puzzle.on) return
		
		drag=1
		drag_sy=e.data.global.y/app.stage.scale.y
		drag_sx=e.data.global.x/app.stage.scale.x

		sound.play('click')

		//each puzzle block has compositionInd
		if (this.compositionInd>=0)
			drag_array=compositions[this.compositionInd]
		else
			drag_array=[this.ind]
		
		objects.snap_shape.visible=true
		//objects.snap_bcg.visible=true

		for (let ind of drag_array){
			const block=objects.puzzle_blocks[ind]
			// block.zIndex+=10
			block.sy=block.y
			block.sx=block.x
			block.frame.tint=0xffff00
			objects.puzzle_shadows[ind].visible=false
			block.m_cells.forEach(c=>c.alpha=0.75)
		}

		//обновляем z индекс
		puzzle.send_composition_to_front(drag_array)
		puzzle.draw_snap_block(drag_array)

	},
	
	releaseAll(){
		
		if(!drag) return
		if(!drag_array) return
		
		for (const ind of drag_array){
			const block=objects.puzzle_blocks[ind]
			block.y=block.sy
			block.x=block.sx

			objects.puzzle_shadows[ind].y=block.y+5
			objects.puzzle_shadows[ind].x=block.x+5
		}
		
		this.block_up()
		
	},

	async block_up(){

		if (!drag) return
		drag=0

		for (let m of drag_array){
			const block=objects.puzzle_blocks[m]
			block.frame.tint=CELL_FRAME_COLOR
			block.m_cells.forEach(c=>c.alpha=1)
			objects.puzzle_shadows[m].visible=true
			this.snap_block(block)
		}

		await anim3.wait(0.1)

		//compositions=[]
		const [comp,new_comp_flag]=this.try_get_composition(drag_array)
		if (new_comp_flag){

			anim3.add(objects.completeIcon,{angle:[0,10,'shake']}, true, 0.5)

			compositions.push([])
			const newCompInd=compositions.length-1
			const new_comp=compositions[newCompInd]			
			for (let i=0;i<comp.length;i++){
				const ind=comp[i]
				new_comp.push(ind)
				objects.puzzle_blocks[ind].compositionInd=newCompInd
			}
			
			const final_pic=new_comp.length===this.blocks_num

			this.draw_comp_frame(comp)
			this.hl_shape(comp)
			sound.play('snap2')
						
			this.update_progress()

			if (final_pic) this.close_puzzle()
				
			this.noMistakeRow++
			

		}else{
			assets.snap1.play()
			this.noMistakeRow=0
		}


		this.processCombo()
		this.send_composition_to_front(comp)

		drag_array=[]
		objects.snap_shape.visible=false

	},

	processCombo(){
		
		if (this.noMistakeRow<2) return
				
		const comboLevel=Math.min(this.noMistakeRow-2,2)
		
		const comboTexture=[assets.combo_1,assets.combo_2,assets.combo_3][comboLevel]
		
		objects.combo_caption.texture=comboTexture
		anim3.add(objects.combo_caption,{scale_xy:[0.5,0.666,'easeOutBack'],alpha:[0,1,'linear']}, true, 0.2)
		clearTimeout(this.comboHeaderTimer)
		this.comboHeaderTimer=setTimeout(()=>{
			anim3.add(objects.combo_caption,{scale_xy:[0.666,0.2,'easeInBack'],alpha:[1,0,'linear']}, false, 0.2)
		},2000)			

	},

	async snap_block(block){

		const tx=block.x
		const ty=block.y

		block.gy=Math.round(ty / CELL_ON_STAGE_SIZE)
		block.gx=Math.round(tx / CELL_ON_STAGE_SIZE)

		await this.place_block_to_grid(block)
	},
	
	mouse_move(e){

		if(!drag) return
		if(!drag_array) return

		const my=e.data.global.y/app.stage.scale.y
		const mx=e.data.global.x/app.stage.scale.x

		const dx=mx-drag_sx
		const dy=my-drag_sy
		
		objects.snap_shape.x=objects.snap_shape.sx+dx
		objects.snap_shape.y=objects.snap_shape.sy+dy
		this.snap_block(objects.snap_shape)
		
		//draw_snap_block(drag_array)

		for (const ind of drag_array){
			const block=objects.puzzle_blocks[ind]
			block.y=block.sy+dy
			block.x=block.sx+dx

			objects.puzzle_shadows[ind].y=block.y+5
			objects.puzzle_shadows[ind].x=block.x+5
		}

	},
		
	async close(){
		
		this.on=0
		some_process.puzzle=()=>{}
		anim3.add(objects.puzzle_cont,{x:[objects.puzzle_cont.x,objects.puzzle_cont.x-800,'linear']}, false, 1)
		//anim3.add(objects.puzzle_next_btn,{scale_xy:[0.666,0.1,'linear'],alpha:[1,0,'linear']}, false, 0.4)
		if (objects.puzzleFooterCont.visible)
			anim3.add(objects.puzzleFooterCont,{y:[objects.puzzleFooterCont.y,800,'linear']}, false, 1)
		if (objects.complete_icon_cont.visible)
			anim3.add(objects.complete_icon_cont,{x:[objects.complete_icon_cont.x,objects.complete_icon_cont.x-500,'linear'],y:[objects.complete_icon_cont.y,objects.complete_icon_cont.y-150,'linear']}, false, 0.4)	
		if (objects.gameFinFooterCont.visible)
			anim3.add(objects.gameFinFooterCont,{y:[objects.gameFinFooterCont.y,800,'linear']}, false, 0.4)
		await anim3.add(objects.header_cont,{y:[objects.header_cont.y,-200,'linear']}, false, 1)


	}
}

loseDlg={
	
	resolver:0,
	
	activate(r){
		this.resolver=r	
		anim3.add(objects.loseDlgCont,{scale_xy:[0.2,1,'easeOutBack'],alpha:[0,1,'linear']}, true, 0.25)
	},
	
	resumeBtnDown(){
		
		anim3.add(objects.loseDlgResumeBtn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.15)
		this.resolver('resume')
		this.close()
		
	},
	
	okBtnDown(){
		if (anim3.any_on()) return;	
		anim3.add(objects.loseDlgOkBtn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.15)
		this.resolver('ok')
		this.close()
	},
	
	restartBtnDown(){
		if (anim3.any_on()) return;	
		puzzle.activate(main_menu.selectedWorld)
		this.resolver('restart')
		this.close()
		
	},
	
	closeBtnDown(){
		
		anim3.add(objects.loseDlgCloseBtn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.15)
		
	},
	
	close(){
		
		anim3.add(objects.loseDlgCont,{scale_xy:[1,0.2,'easeInBack'],alpha:[1,0,'linear']}, false, 0.25)
		
	}
	
	
}

shop={
	
	activate(){		
		
		anim3.add(objects.shopCont,{y:[-470,objects.shopCont.sy,'easeOutCubic']}, true, 0.5)
		
	},
	
	closeBtnDown(){
		
		anim3.add(objects.shopCloseBtn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.15)
		anim3.add(objects.shopCont,{y:[objects.shopCont.y,-470,'linear']}, false, 0.25)
		
	},
	
	minBoost(min){		
		puzzle.boostMin(min)		
	}	
}

star_bonus={
	
	start_tm:0,
	seq_len:0,
	activate(comp){
		
		if (this.seq_len){
			
			this.show_stars()
			
		}
		
		this.seq_len++
		
		
	},
	
	shuffle_array(array) {
		for (let i = array.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[array[i], array[j]] = [array[j], array[i]];
		}
	},
	
	async add(comp,delay){
				
		const stars=[]
		
		const pos_data=[]
		for (let ind of comp){
			const block=objects.puzzle_blocks[ind]
			for (let pnt of figures[block.id]){
				const cen_y=(0.5+block.gy+pnt[0])*CELL_ON_STAGE_SIZE
				const cen_x=(0.5+block.gx+pnt[1])*CELL_ON_STAGE_SIZE
				pos_data.push([cen_y,cen_x])
			}
		}
		
		this.shuffle_array(pos_data)
		
		const stars_to_add=Math.min(pos_data.length,35)
		
		const cur_pool=[]		
		for (let i=0;i<objects.stars_pool.length;i++){
			const star=objects.stars_pool[i]
			if (!star.visible){
				cur_pool.push(star)				
				if (cur_pool.length===stars_to_add)
					break
			}			
		}
		
		
		await anim3.wait(delay||0.01)
		sound.play('bonus')
		
		//анимируем
		for (let i=0;i<cur_pool.length;i++){
			
			const pos=pos_data[i]
			const star=cur_pool[i]
			
			star.y=pos[0]+irnd(-10,10)
			star.x=pos[1]+irnd(-10,10)
			star.rotation=Math.random()*6.28
			anim3.add(star,{alpha:[0,1,'linear'],scale_xy:[0,0.4,'easeOutBack']}, true, 0.25)
			
			
		}
		
		await anim3.wait(0.5)
		
		for (const star of cur_pool){
			anim3.add(star,{x:[star.x,31,'linear'],y:[star.y,17,'linear'],rotation:[0,5,'linear']}, true, 0.5).then(()=>{
				puzzle.tar_stars++
			})			
		}
		
		await anim3.wait(0.5)
		
		for (const star of cur_pool)
			anim3.add(star,{alpha:[1,0,'linear']}, false, 0.5)
		
	},

	process(){
		
		const tm=Date.now()
		const left=1-(tm-start_tm)/10000
		objects.star_bonus_bar.mask.width=85*left
		if (left<=0)
			this.close()
		
		//objects.star_bonus_icon.rotation+=0.02
		
	},
	
	close(){
		
		objects.star_bonus_icon.texture=null
		some_process.star_bonus=()=>{}
		this.cnt=0
		//anim3.add(objects.star_bonus_cont,{x:[objects.star_bonus_cont.x,-100,'easeInBack']}, false, 0.25)
		this.on=0
		
	}	
		
}

let drag=0
let drag_sy=0
let drag_sx=0
let drag_array=[]
let compositions=[]

tut={

	next_btn_res:0,
	shown:0,
	
	async activate(){		
		
		
		if (this.shown){
			puzzle.activate(main_menu.selectedWorld)	
			return			
		}
		this.shown=1
		
		objects.tutCont.visible=true
		objects.tutPiece0.visible=true
		objects.tutPiece1.visible=true
		objects.tutPiece2.visible=true
		objects.tutPiece2shadow.visible=true
		objects.tutPiece3.visible=false
		objects.tutPiece4.visible=false
		
		anim3.add(objects.tutHeader,{y:[-200,objects.tutHeader.sy,'linear']}, true, 1)
		await anim3.add(objects.tutCont,{x:[800,0,'linear']}, true, 1)
		
		let hdx=0
		let hdy=0
		
		objects.tutHand.texture=assets.tutHandImg
		await anim3.add(objects.tutHand,{x:[450,313,'linear'],y:[700,528,'linear']}, true, 0.5)
		await anim3.wait(0.5)
		sound.play('click')
		objects.tutHand.texture=assets.tutHandClickImg
		await anim3.wait(0.5)
		
		hdx=90-objects.tutPiece1.x
		hdy=390-objects.tutPiece1.y
		anim3.add(objects.tutPiece1,{x:[null,90,'linear'],y:[null,390,'linear']}, true, 0.5)		
		await anim3.add(objects.tutHand,{x:[null,objects.tutHand.x+hdx,'linear'],y:[null,objects.tutHand.y+hdy,'linear']}, true, 0.5)		

		await anim3.wait(0.5)
		sound.play('snap2')
		objects.tutHand.texture=assets.tutHandImg
		objects.tutPiece0.visible=false
		objects.tutPiece1.visible=false
		objects.tutPiece3.visible=true
		await anim3.wait(0.5)
		sound.play('click')
		objects.tutHand.texture=assets.tutHandClickImg
		await anim3.wait(0.5)
		
		
		hdx=110-objects.tutPiece3.x
		hdy=290-objects.tutPiece3.y
		anim3.add(objects.tutPiece3,{x:[null,110,'linear'],y:[null,290,'linear']}, true, 0.5)		
		await anim3.add(objects.tutHand,{x:[null,objects.tutHand.x+hdx,'linear'],y:[null,objects.tutHand.y+hdy,'linear']}, true, 0.5)	

		
		await anim3.wait(0.5)
		sound.play('snap2')
		sound.play('puzzle_complete')
		objects.tutHand.texture=assets.tutHandImg
		objects.tutPiece2.visible=false
		objects.tutPiece2shadow.visible=false
		objects.tutPiece3.visible=false
		objects.tutPiece4.visible=true
		anim3.add(objects.tutHand,{x:[null,500,'linear'],y:[null,450,'linear']}, false, 0.5)	
		
		
		
		const startTMS=TM.s
		some_process.tut=function(){
			objects.sun_rays.rotation+=0.03;
			objects.tutPiece4.rotation=Math.sin((TM.s-startTMS)*10)*0.07;		
		}
		anim3.add(objects.sun_rays,{alpha:[0,1,'linear']}, true, 0.5)		
		anim3.add(objects.stars_net,{scale_xy:[0.1,0.66,'ease2back'],rotation:[0,2,'linear'],alpha:[1,0,'linear']}, true, 3)
		
		
		
		await anim3.add(objects.puzzle_next_btn,{scale_xy:[0.1,0.666,'easeOutBack'],y:[800,objects.puzzle_next_btn.sy,'easeOutCubic']}, true, 0.5)
		objects.puzzle_next_btn.pointerdown=function(){sound.play('click');	tut.next_btn_res(1)}
		await new Promise(res=>{
			this.next_btn_res=res			
		})
		some_process.tut=()=>{}
		anim3.add(objects.tutHeader,{y:[objects.tutHeader.y,-200,'linear']}, false, 0.5)
		anim3.add(objects.tutCont,{x:[0,-800,'linear']}, false, 1)
		
		this.close()
	},
	
	close(){
		anim3.add(objects.puzzle_next_btn,{scale_xy:[0.666,0.1,'linear'],alpha:[1,0,'linear']}, false, 0.4)
		puzzle.activate(main_menu.selectedWorld)		
	}
	
}

const TOP_HEADER_HEIGHT=280
const CARD_USABLE_MARGIN=10
const CARDS_VIEWPORT_TOP=290
const CARDS_TOTAL_WIDTH=170
const CARDS_TOTAL_HEIGHT=210
const CARDS_VIEWPORT_BOTTOM=720
const CARD_NONUSABLE_MARGIN=10
const CARD_TOTAL_MARGIN=CARD_USABLE_MARGIN+CARD_NONUSABLE_MARGIN
const CARD_USABLE_HEIGHT=170
const DWCARD_USABLE_WIDTH=200

function loadTextureFromUrl(url){

	if (!url) return PIXI.Texture.WHITE
			
	return new Promise(res => {
		const timeout = setTimeout(() => {
			console.log('Timeout to load: ', url);
			res(PIXI.Texture.WHITE);
		}, 3000);

		PIXI.Texture.fromURL(url).then(t => {
			clearTimeout(timeout);
			res(t||PIXI.Texture.WHITE);
		}).catch((error) => {
			clearTimeout(timeout);
			console.error('Failed to load texture:', error);
			res(PIXI.Texture.WHITE);
		})
	})
}


previewLoader={
	
	loadingQueue:[],
	isLoading:0,
	
	add(theme, picIndex){		
		
		this.loadingQueue.push({theme,picIndex})
		this.load()
				
	},
	
	async load(){
		
        if (this.isLoading) return
        this.isLoading = 1
		
        // Process items one by one and remove them from the queue
        while (this.loadingQueue.length > 0) {
            const { theme, picIndex } = this.loadingQueue.shift();
            const imgName = `${theme}${picIndex}`

            if (puzzleImages[imgName]) continue

            try {
                puzzleImages[imgName] = await loadTextureFromUrl(`images/${theme}/${picIndex}.jpg`)
				main_menu.previewLodedEvent(imgName)
            } catch (error) {
                console.error(`Failed to load image: ${imgName}`, error);
            }
        }

        this.isLoading = 0
		
	}
	
},

main_menu={
	
	order:[],
	init_flag:0,
	cur_world:0,
	dragSx:0,
	dragSy:0,
	prvMX:0,
	prvMY:0,
	moveAmountWhenDrag:0,
	dragZone:'',
	wCardsTop:0,
	wCardsBottom:0,
	wCardsTopRow:[],
	wCardsBottomRow:[],
	dwLeftCard:0,
	dwRightCard:0,
	prvDwScroll:0,
	cur_comp:0,
	preview_update_on:0,
	prvSparkTm:0,
	prvShakeTm:0,
	selectedWorld:-1,
	sparksInitPosData:[{x:243,y:56},{x:301,y:48},{x:338,y:44},{x:378,y:44},{x:423,y:45},{x:470,y:47},{x:512,y:53},{x:568,y:59}],
	
	async activate(next_puzzle){
		
		anim3.add(objects.puzzle_menu_cont,{y:[800,0,'linear']}, true, 1)
		some_process.sparks=this.process.bind(this)
				
				
		//тупо размещаем иконки основных уровней
		this.setDWCardsPos(0)		
		this.setWCardsPos(CARDS_VIEWPORT_TOP)		
		this.recalcWCardsPos()
		
		this.dwLeftCard=objects.dwCards[0]
		this.dwRightCard=objects.dwCards[objects.dwCards.length-1]
		
		objects.bcg.interactive=true;
		objects.bcg.pointermove=this.pointermove.bind(this);
		//objects.bcg.pointerdown=this.pointerdown.bind(this);
		//objects.bcg.pointerup=this.pointerup.bind(this);
		//objects.bcg.pointerupoutside=this.pointerup.bind(this);
		

	},	
	
	previewLodedEvent(loadedImg){
				
		for (const wCard of objects.wCards){
			
			const wData=worldsData[wCard.worldIndex]
			const firstPicIndex=wData.pics[0]
			const theme=wData.theme
			const imgName=`${theme}${firstPicIndex}`
			if (loadedImg===imgName)
				wCard.picPreview.texture=puzzleImages[loadedImg]
			
		}
		
	},
	
	get_world_comp(w_ind){		
		
		if (w_ind<0) return 0
		
		let remains=all_completed
		for (let w=0;w<w_ind;w++){
			const worlds_size=worldsData[w].pics.length
			remains-=worlds_size
		}
		
		const tar_worlds_size=worldsData[w_ind].pics.length
		if (remains>=tar_worlds_size) return tar_worlds_size
		//if (remains<=0) return 0
		return remains
		
	},
	
	recalcWCardsPos(){		
		
		const wCardsSorted=objects.wCards.sort((a,b)=>a.y-b.y)
		//top and bottom rows of cards
		this.wCardsTopRow=[wCardsSorted[0],wCardsSorted[1],wCardsSorted[2]]
		this.wCardsBottomRow=[wCardsSorted[9],wCardsSorted[10],wCardsSorted[11]]
		this.wCardsTop=wCardsSorted[0].y-CARDS_TOTAL_HEIGHT*0.5
		this.wCardsBottom=wCardsSorted[11].y+CARDS_TOTAL_HEIGHT*0.5
				
	},
	
	recalcDWCardsPos(){		
		
		objects.dwCards.sort((a,b)=>a.x-b.x)
		//top and bottom rows of cards
		this.dwLeftCard=objects.dwCards[0]
		this.dwRightCard=objects.dwCards[objects.dwCards.length-1]
	},
		
	setWCardsPos(posY){		
		//placing cards
		let i=0
		for (let y=0;y<4;y++){
			for (let x=0;x<3;x++){	
				const card=objects.wCards[i]
				card.x=x*140+ card.pivot.x
				card.y=posY+card.pivot.y+y*(CARD_USABLE_HEIGHT+CARD_USABLE_MARGIN)-CARD_NONUSABLE_MARGIN  //remove unusable margin amount
				card.setWorld(card.worldIndex===-1?i:card.worldIndex)
				i++
			}			
		}		
	},
		
	setDWCardsPos(posX){		
		//placing cards

		for (let i=0;i<objects.dwCards.length;i++){	
			const card=objects.dwCards[i]
			card.index=card.index ?? i
			card.x=i*210-10
			card.y=160	
		}			
	
	},
	
	processDWCardsScroll(mx,my){
		
		const dx=mx-this.prvMX			
		this.shiftDWCards(dx)	
		this.prvMX=mx
		this.prvDwScroll=TM.s
		
	},
	
	shiftDWCards(dx){
		
		const newLeft=this.dwLeftCard.x+dx
		const newRight=this.dwRightCard.x+this.dwRightCard.width+dx
		
		if (newLeft>-9.9){
			this.dwRightCard.x-=(DWCARD_USABLE_WIDTH+CARD_USABLE_MARGIN)*objects.dwCards.length	
			this.recalcDWCardsPos()
			console.log('moved from end')
			return
		} 
		if (newRight<M_WIDTH+10) {
			this.dwLeftCard.x+=(DWCARD_USABLE_WIDTH+CARD_USABLE_MARGIN)*objects.dwCards.length	
			this.recalcDWCardsPos()
			console.log('moved from beginning')
			return
		}
		
		for (const card of objects.dwCards)
			card.x+=dx
		
	},
	
	processWCardsScroll(mx,my){
		
		const dy=my-this.prvMY
							
		const newWCardsTop=this.wCardsTop+dy
		const newWCardsBottom=this.wCardsBottom+dy
		
		//top row, no more levels
		if (this.wCardsTopRow[0].worldIndex===0 && newWCardsTop>CARDS_VIEWPORT_TOP-CARD_USABLE_MARGIN){	
			this.setWCardsPos(CARDS_VIEWPORT_TOP)
			return
		}		
		
		//last row, no more levels
		const lastWorldIndex=worldsData.length-1
		if (this.wCardsBottomRow[2].worldIndex===lastWorldIndex && (newWCardsBottom-CARD_USABLE_MARGIN)<CARDS_VIEWPORT_BOTTOM){
			this.setWCardsPos(CARDS_VIEWPORT_BOTTOM-4*(CARD_USABLE_HEIGHT+CARD_USABLE_MARGIN)-CARD_USABLE_MARGIN)
			//this.setWCardsPos(-10)
			return
		}
		
		for (const card of objects.wCards)
			card.y+=dy

		this.wCardsBottom+=dy
		this.wCardsTop=newWCardsTop
		
		//console.log(this.wCardsBottom)
		
		if (this.wCardsBottom<CARDS_VIEWPORT_BOTTOM+0.1){			
			//moving first row down
			this.wCardsTopRow.forEach(card=>{
				card.y+=(CARD_USABLE_HEIGHT+CARD_USABLE_MARGIN)*4	
				card.worldIndex+=12
				card.setWorld(card.worldIndex)
				card.setW
			})
			this.recalcWCardsPos()
			console.log(this.wCardsBottom,'shifted to bottom')
		}
		
		if (this.wCardsTop>CARDS_VIEWPORT_TOP-CARD_USABLE_MARGIN+0.1){			
			//moving last row to top
			this.wCardsBottomRow.forEach(card=>{
				card.y-=(CARD_USABLE_HEIGHT+CARD_USABLE_MARGIN)*4	
				card.worldIndex-=12
				card.setWorld(card.worldIndex)
			})
			this.recalcWCardsPos()
			console.log(this.wCardsBottom,'shifted to top')
		}
		
		
		this.prvMY=my
		
	},
	
	pointerdown(e){
		
		const mx = e.data.global.x/app.stage.scale.x;
		const my = e.data.global.y/app.stage.scale.y;
		
		this.prvMX=mx
		this.prvMY=my
		this.dragSx=mx
		this.dragSy=my
		
		if (my<270)
			this.dragZone='dwCards'
		else
			this.dragZone='wCards'
		
		this.moveAmountWhenDrag=0
	},
		
	pointermove(e){

		if(!this.dragSy) return
		
		const mx=e.data.global.x/app.stage.scale.x;
		const my=e.data.global.y/app.stage.scale.y;
		
		if (this.dragZone==='wCards') this.processWCardsScroll(mx,my)
		if (this.dragZone==='dwCards') this.processDWCardsScroll(mx,my)
			
		this.moveAmountWhenDrag++

	},
		
	wheelScroll(e){
		
		this.processWCardsScroll(0,this.prvMY-e.deltaY*0.25)
		
	},
	
	pointerup(e,card){
		
		if (this.moveAmountWhenDrag<10){
			
			console.log('Clicked: ',card.index)		
			const my = e.data.global.y/app.stage.scale.y;			
			if (my<CARDS_VIEWPORT_BOTTOM&&card.type==='wCard')
				this.selectCard(card)
		}

		this.dragSy=0

	},
	
	selectCard(card){
				
		if (card.lock_icon.visible){
			return
		}
		
		sound.play('click')
		console.log('selected world',card.worldIndex)
		objects.wCards.forEach(c=>{
			if (c.selFrame.visible){
				c.selFrame.visible=false				
				anim3.add(c,{scale_xy:[1,0.9,'linear']}, true,0.1)
				
			}		
		})
		card.selFrame.visible=true
		this.selectedWorld=card.worldIndex
		anim3.add(card,{scale_xy:[0.9,1,'easeOutBack']}, true,0.2)
	},
		
	startBtnDown(){
		
		if (anim3.any_on() || this.selectedWorld<0)
			return

		sound.play('switchLev')
		//anim3.add(objects.puzzle_menu_start_btn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.2)
				
		tut.activate()
		this.close()
	
	},
		
	buyCoins(){
		
		
		
	},
		
	process(){
	
		if (TM.s-this.prvSparkTm>0.25){
			
			const spark=objects.sparks.find(s=>s.visible===false)
			if (spark){				
				const rndPos=this.sparksInitPosData[irnd(0,this.sparksInitPosData.length-1)]
				const sx=rndPos.x
				const sy=rndPos.y
				const randAng=Math.random()*6.28-3.14
				
				const randDist=irnd(100,200)
				const tx=sx+Math.sin(randAng)*randDist
				const ty=sy+Math.cos(randAng)*randDist
				
				const tarAngle=irnd(0,360)				
				anim3.add(spark,{x:[sx,tx,'linear'],y:[sy,ty,'linear'],scale_xy:[0,0.25,'ease2back'],rotation:[0,randAng,'linear'],alpha:[1,0,'linear']}, false,3,false)
				
			}
			this.prvSparkTm=TM.s
		}	
		
		if (TM.s-this.prvShakeTm>3){
			if (Math.random()>0.5)
				anim3.add(objects.puzzle_menu_title,{scale_x:[0.6666,0.7,'shake']}, true, 0.5,0)
			else
				anim3.add(objects.puzzle_menu_title,{rotation:[0,0.1,'shake']}, true, 0.5,0)	
			this.prvShakeTm=TM.s
		}
		
		if (TM.s-this.prvDwScroll>3)
			this.shiftDWCards(-0.4)
			
	},
		
	switch_down(dir){
		
		if(anim3.any_on()){
			sound.play('locked');
			return;
		}
		
		if (dir===-1)
			anim3.add(objects.puzzle_menu_prv_btn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.2)
		
		if (dir===1)
			anim3.add(objects.puzzle_menu_next_btn,{scale_xy:[0.666,0.5,'ease2back']}, true, 0.2)
		
		sound.play('switchLev')
		
		this.shift_worlds(dir)
		
	},
	
	close(){
		
		some_process.anim_bcg=()=>{}
		anim3.add(objects.puzzle_menu_cont,{y:[0,800,'linear']}, false, 1)
		some_process.sparks=()=>{}
		//objects.anim_bcg.visible=false
		//objects.anim_bcg_overlay.visible=false
	}
}

async function init_game_env(lang) {


	//создаем приложение пикси и добавляем тень
	const dw=M_WIDTH/document.body.clientWidth;
	const dh=M_HEIGHT/document.body.clientHeight;
	const resolution=Math.max(dw,dh,1.2);
	const opts={width:800, height:450,antialias:false,resolution,autoDensity:true};
	app.stage = new PIXI.Container();
	app.renderer = new PIXI.Renderer(opts);
	document.body.appendChild(app.renderer.view).style["boxShadow"] = "0 0 15px #000000";
	document.body.style.backgroundColor = 'rgb(141,211,200)';

	await main_loader.load1()
	addEventListener("wheel", e => {main_menu.wheelScroll(e)})
	
	//запускаем главный цикл
	main_loop.start();

	resize();
	window.addEventListener("resize", resize);

	main_menu.activate()

}

main_loop={
	
	lastTime:0,	
	
	start(fps){
	
		TM.ms = 0
		TM.s=0
		this.run(TM.ms)
		
	},
	
	run(t){		
		
		const delta = t - this.lastTime							
		const cap_delta = Math.min(delta,16.666)	
					
		TM.ms=t
		TM.s=TM.ms*0.001					
					
		anim3.process()

		//обрабатываем минипроцессы
		for (const key in some_process)
			some_process[key](cap_delta)

		app.renderer.render(app.stage)			
		
		this.lastTime = t
		requestAnimationFrame(main_loop.run.bind(this))	
		
	}	
	
}

