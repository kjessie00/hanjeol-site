function wt(s){let t=s[0],e=s[1],i=s[2];return Math.sqrt(t*t+e*e+i*i)}function Z(s,t){return s[0]=t[0],s[1]=t[1],s[2]=t[2],s}function Yt(s,t,e,i){return s[0]=t,s[1]=e,s[2]=i,s}function Tt(s,t,e){return s[0]=t[0]+e[0],s[1]=t[1]+e[1],s[2]=t[2]+e[2],s}function St(s,t,e){return s[0]=t[0]-e[0],s[1]=t[1]-e[1],s[2]=t[2]-e[2],s}function Ht(s,t,e){return s[0]=t[0]*e[0],s[1]=t[1]*e[1],s[2]=t[2]*e[2],s}function $t(s,t,e){return s[0]=t[0]/e[0],s[1]=t[1]/e[1],s[2]=t[2]/e[2],s}function tt(s,t,e){return s[0]=t[0]*e,s[1]=t[1]*e,s[2]=t[2]*e,s}function jt(s,t){let e=t[0]-s[0],i=t[1]-s[1],n=t[2]-s[2];return Math.sqrt(e*e+i*i+n*n)}function Kt(s,t){let e=t[0]-s[0],i=t[1]-s[1],n=t[2]-s[2];return e*e+i*i+n*n}function Mt(s){let t=s[0],e=s[1],i=s[2];return t*t+e*e+i*i}function Qt(s,t){return s[0]=-t[0],s[1]=-t[1],s[2]=-t[2],s}function Zt(s,t){return s[0]=1/t[0],s[1]=1/t[1],s[2]=1/t[2],s}function J(s,t){let e=t[0],i=t[1],n=t[2],r=e*e+i*i+n*n;return r>0&&(r=1/Math.sqrt(r)),s[0]=t[0]*r,s[1]=t[1]*r,s[2]=t[2]*r,s}function Rt(s,t){return s[0]*t[0]+s[1]*t[1]+s[2]*t[2]}function Lt(s,t,e){let i=t[0],n=t[1],r=t[2],a=e[0],h=e[1],o=e[2];return s[0]=n*o-r*h,s[1]=r*a-i*o,s[2]=i*h-n*a,s}function Jt(s,t,e,i){let n=t[0],r=t[1],a=t[2];return s[0]=n+i*(e[0]-n),s[1]=r+i*(e[1]-r),s[2]=a+i*(e[2]-a),s}function te(s,t,e,i,n){let r=Math.exp(-i*n),a=t[0],h=t[1],o=t[2];return s[0]=e[0]+(a-e[0])*r,s[1]=e[1]+(h-e[1])*r,s[2]=e[2]+(o-e[2])*r,s}function ee(s,t,e){let i=t[0],n=t[1],r=t[2],a=e[3]*i+e[7]*n+e[11]*r+e[15];return a=a||1,s[0]=(e[0]*i+e[4]*n+e[8]*r+e[12])/a,s[1]=(e[1]*i+e[5]*n+e[9]*r+e[13])/a,s[2]=(e[2]*i+e[6]*n+e[10]*r+e[14])/a,s}function se(s,t,e){let i=t[0],n=t[1],r=t[2],a=e[3]*i+e[7]*n+e[11]*r+e[15];return a=a||1,s[0]=(e[0]*i+e[4]*n+e[8]*r)/a,s[1]=(e[1]*i+e[5]*n+e[9]*r)/a,s[2]=(e[2]*i+e[6]*n+e[10]*r)/a,s}function ie(s,t,e){let i=t[0],n=t[1],r=t[2];return s[0]=i*e[0]+n*e[3]+r*e[6],s[1]=i*e[1]+n*e[4]+r*e[7],s[2]=i*e[2]+n*e[5]+r*e[8],s}function re(s,t,e){let i=t[0],n=t[1],r=t[2],a=e[0],h=e[1],o=e[2],l=e[3],c=h*r-o*n,f=o*i-a*r,p=a*n-h*i,g=h*p-o*f,A=o*c-a*p,E=a*f-h*c,y=l*2;return c*=y,f*=y,p*=y,g*=2,A*=2,E*=2,s[0]=i+c+g,s[1]=n+f+A,s[2]=r+p+E,s}var ne=(function(){let s=[0,0,0],t=[0,0,0];return function(e,i){Z(s,e),Z(t,i),J(s,s),J(t,t);let n=Rt(s,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function ae(s,t){return s[0]===t[0]&&s[1]===t[1]&&s[2]===t[2]}var L=class s extends Array{constructor(t=0,e=t,i=t){return super(t,e,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,e=t,i=t){return t.length?this.copy(t):(Yt(this,t,e,i),this)}copy(t){return Z(this,t),this}add(t,e){return e?Tt(this,t,e):Tt(this,this,t),this}sub(t,e){return e?St(this,t,e):St(this,this,t),this}multiply(t){return t.length?Ht(this,this,t):tt(this,this,t),this}divide(t){return t.length?$t(this,this,t):tt(this,this,1/t),this}inverse(t=this){return Zt(this,t),this}len(){return wt(this)}distance(t){return t?jt(this,t):wt(this)}squaredLen(){return Mt(this)}squaredDistance(t){return t?Kt(this,t):Mt(this)}negate(t=this){return Qt(this,t),this}cross(t,e){return e?Lt(this,t,e):Lt(this,this,t),this}scale(t){return tt(this,this,t),this}normalize(){return J(this,this),this}dot(t){return Rt(this,t)}equals(t){return ae(this,t)}applyMatrix3(t){return ie(this,this,t),this}applyMatrix4(t){return ee(this,this,t),this}scaleRotateMatrix4(t){return se(this,this,t),this}applyQuaternion(t){return re(this,this,t),this}angle(t){return ne(this,t)}lerp(t,e){return Jt(this,this,t,e),this}smoothLerp(t,e,i){return te(this,this,t,e,i),this}clone(){return new s(this[0],this[1],this[2])}fromArray(t,e=0){return this[0]=t[e],this[1]=t[e+1],this[2]=t[e+2],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t[e+2]=this[2],t}transformDirection(t){let e=this[0],i=this[1],n=this[2];return this[0]=t[0]*e+t[4]*i+t[8]*n,this[1]=t[1]*e+t[5]*i+t[9]*n,this[2]=t[2]*e+t[6]*i+t[10]*n,this.normalize()}};var It=new L,Ie=1,et=class{constructor({canvas:t=document.createElement("canvas"),width:e=300,height:i=150,dpr:n=1,alpha:r=!1,depth:a=!0,stencil:h=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:f="default",autoClear:p=!0,webgl:g=2}={}){let A={alpha:r,depth:a,stencil:h,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f};this.dpr=n,this.alpha=r,this.color=!0,this.depth=a,this.stencil=h,this.premultipliedAlpha=l,this.autoClear=p,this.id=Ie++,g===2&&(this.gl=t.getContext("webgl2",A)),this.isWebgl2=!!this.gl,this.gl||(this.gl=t.getContext("webgl",A)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(e,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(t,e){this.width=t,this.height=e,this.gl.canvas.width=t*this.dpr,this.gl.canvas.height=e*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:t+"px",height:e+"px"})}setViewport(t,e,i=0,n=0){this.state.viewport.width===t&&this.state.viewport.height===e||(this.state.viewport.width=t,this.state.viewport.height=e,this.state.viewport.x=i,this.state.viewport.y=n,this.gl.viewport(i,n,t,e))}setScissor(t,e,i=0,n=0){this.gl.scissor(i,n,t,e)}enable(t){this.state[t]!==!0&&(this.gl.enable(t),this.state[t]=!0)}disable(t){this.state[t]!==!1&&(this.gl.disable(t),this.state[t]=!1)}setBlendFunc(t,e,i,n){this.state.blendFunc.src===t&&this.state.blendFunc.dst===e&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===n||(this.state.blendFunc.src=t,this.state.blendFunc.dst=e,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=n,i!==void 0?this.gl.blendFuncSeparate(t,e,i,n):this.gl.blendFunc(t,e))}setBlendEquation(t,e){t=t||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===t&&this.state.blendEquation.modeAlpha===e)&&(this.state.blendEquation.modeRGB=t,this.state.blendEquation.modeAlpha=e,e!==void 0?this.gl.blendEquationSeparate(t,e):this.gl.blendEquation(t))}setCullFace(t){this.state.cullFace!==t&&(this.state.cullFace=t,this.gl.cullFace(t))}setFrontFace(t){this.state.frontFace!==t&&(this.state.frontFace=t,this.gl.frontFace(t))}setDepthMask(t){this.state.depthMask!==t&&(this.state.depthMask=t,this.gl.depthMask(t))}setDepthFunc(t){this.state.depthFunc!==t&&(this.state.depthFunc=t,this.gl.depthFunc(t))}setStencilMask(t){this.state.stencilMask!==t&&(this.state.stencilMask=t,this.gl.stencilMask(t))}setStencilFunc(t,e,i){this.state.stencilFunc===t&&this.state.stencilRef===e&&this.state.stencilFuncMask===i||(this.state.stencilFunc=t||this.gl.ALWAYS,this.state.stencilRef=e||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(t||this.gl.ALWAYS,e||0,i||0))}setStencilOp(t,e,i){this.state.stencilFail===t&&this.state.stencilDepthFail===e&&this.state.stencilDepthPass===i||(this.state.stencilFail=t,this.state.stencilDepthFail=e,this.state.stencilDepthPass=i,this.gl.stencilOp(t,e,i))}activeTexture(t){this.state.activeTextureUnit!==t&&(this.state.activeTextureUnit=t,this.gl.activeTexture(this.gl.TEXTURE0+t))}bindFramebuffer({target:t=this.gl.FRAMEBUFFER,buffer:e=null}={}){this.state.framebuffer!==e&&(this.state.framebuffer=e,this.gl.bindFramebuffer(t,e))}getExtension(t,e,i){return e&&this.gl[e]?this.gl[e].bind(this.gl):(this.extensions[t]||(this.extensions[t]=this.gl.getExtension(t)),e?this.extensions[t]?this.extensions[t][i].bind(this.extensions[t]):null:this.extensions[t])}sortOpaque(t,e){return t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program.id!==e.program.id?t.program.id-e.program.id:t.zDepth!==e.zDepth?t.zDepth-e.zDepth:e.id-t.id}sortTransparent(t,e){return t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.zDepth!==e.zDepth?e.zDepth-t.zDepth:e.id-t.id}sortUI(t,e){return t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program.id!==e.program.id?t.program.id-e.program.id:e.id-t.id}getRenderList({scene:t,camera:e,frustumCull:i,sort:n}){let r=[];if(e&&i&&e.updateFrustum(),t.traverse(a=>{if(!a.visible)return!0;a.draw&&(i&&a.frustumCulled&&e&&!e.frustumIntersectsMesh(a)||r.push(a))}),n){let a=[],h=[],o=[];r.forEach(l=>{l.program.transparent?l.program.depthTest?h.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!e)&&(l.worldMatrix.getTranslation(It),It.applyMatrix4(e.projectionViewMatrix),l.zDepth=It.z)}),a.sort(this.sortOpaque),h.sort(this.sortTransparent),o.sort(this.sortUI),r=a.concat(h,o)}return r}render({scene:t,camera:e,target:i=null,update:n=!0,sort:r=!0,frustumCull:a=!0,clear:h}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(h||this.autoClear&&h!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),n&&t.updateMatrixWorld(),e&&e.updateMatrixWorld(),this.getRenderList({scene:t,camera:e,frustumCull:a,sort:r}).forEach(l=>{l.draw({camera:e})})}};var he=new Uint8Array(4);function oe(s){return(s&s-1)===0}var Pe=1,D=class{constructor(t,{image:e,target:i=t.TEXTURE_2D,type:n=t.UNSIGNED_BYTE,format:r=t.RGBA,internalFormat:a=r,wrapS:h=t.CLAMP_TO_EDGE,wrapT:o=t.CLAMP_TO_EDGE,wrapR:l=t.CLAMP_TO_EDGE,generateMipmaps:c=i===(t.TEXTURE_2D||t.TEXTURE_CUBE_MAP),minFilter:f=c?t.NEAREST_MIPMAP_LINEAR:t.LINEAR,magFilter:p=t.LINEAR,premultiplyAlpha:g=!1,unpackAlignment:A=4,flipY:E=i==(t.TEXTURE_2D||t.TEXTURE_3D),anisotropy:y=0,level:M=0,width:I,height:z=I,length:F=1}={}){this.gl=t,this.id=Pe++,this.image=e,this.target=i,this.type=n,this.format=r,this.internalFormat=a,this.minFilter=f,this.magFilter=p,this.wrapS=h,this.wrapT=o,this.wrapR=l,this.generateMipmaps=c,this.premultiplyAlpha=g,this.unpackAlignment=A,this.flipY=E,this.anisotropy=Math.min(y,this.gl.renderer.parameters.maxAnisotropy),this.level=M,this.width=I,this.height=z,this.length=F,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(t=0){let e=!(this.image===this.store.image&&!this.needsUpdate);if((e||this.glState.textureUnits[t]!==this.id)&&(this.gl.renderer.activeTexture(t),this.bind()),!!e){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.wrapR!==this.state.wrapR&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_R,this.wrapR),this.state.wrapR=this.wrapR),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let i=0;i<6;i++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,this.level,this.internalFormat,this.format,this.type,this.image[i]);else if(ArrayBuffer.isView(this.image))this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image):(this.target===this.gl.TEXTURE_2D_ARRAY||this.target===this.gl.TEXTURE_3D)&&this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let i=0;i<this.image.length;i++)this.gl.compressedTexImage2D(this.target,i,this.internalFormat,this.image[i].width,this.image[i].height,0,this.image[i].data);else this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);this.generateMipmaps&&(!this.gl.renderer.isWebgl2&&(!oe(this.image.width)||!oe(this.image.height))?(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR):this.gl.generateMipmap(this.target)),this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let i=0;i<6;i++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,he);else this.width?this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,he);this.store.image=this.image}}};var ze=1,le={},st=class{constructor(t,{vertex:e,fragment:i,uniforms:n={},transparent:r=!1,cullFace:a=t.BACK,frontFace:h=t.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=t.LEQUAL}={}){t.canvas||console.error("gl not passed as first argument to Program"),this.gl=t,this.uniforms=n,this.id=ze++,e||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=r,this.cullFace=a,this.frontFace=h,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=t.createShader(t.VERTEX_SHADER),this.fragmentShader=t.createShader(t.FRAGMENT_SHADER),this.program=t.createProgram(),t.attachShader(this.program,this.vertexShader),t.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:e,fragment:i})}setShaders({vertex:t,fragment:e}){if(t&&(this.gl.shaderSource(this.vertexShader,t),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${ce(t)}`)),e&&(this.gl.shaderSource(this.fragmentShader,e),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${ce(e)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let h=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(h,this.gl.getUniformLocation(this.program,h.name));let o=h.name.match(/(\w+)/g);h.uniformName=o[0],h.nameComponents=o.slice(1)}this.attributeLocations=new Map;let n=[],r=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let h=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,h.name);o!==-1&&(n[o]=h.name,this.attributeLocations.set(h,o))}this.attributeOrder=n.join("")}setBlendFunc(t,e,i,n){this.blendFunc.src=t,this.blendFunc.dst=e,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=n,t&&(this.transparent=!0)}setBlendEquation(t,e){this.blendEquation.modeRGB=t,this.blendEquation.modeAlpha=e}setStencilFunc(t,e,i){this.stencilRef=e,this.stencilFunc.func=t,this.stencilFunc.ref=e,this.stencilFunc.mask=i}setStencilOp(t,e,i){this.stencilOp.stencilFail=t,this.stencilOp.depthFail=e,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:t=!1}={}){let e=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((n,r)=>{let a=this.uniforms[r.uniformName];for(let h of r.nameComponents){if(!a)break;if(h in a)a=a[h];else{if(Array.isArray(a.value))break;a=void 0;break}}if(!a)return ue(`Active uniform ${r.name} has not been supplied`);if(a&&a.value===void 0)return ue(`${r.name} uniform is missing a value parameter`);if(a.value.texture)return e=e+1,a.value.update(e),Pt(this.gl,r.type,n,e);if(a.value.length&&a.value[0].texture){let h=[];return a.value.forEach(o=>{e=e+1,o.update(e),h.push(e)}),Pt(this.gl,r.type,n,h)}Pt(this.gl,r.type,n,a.value)}),this.applyState(),t&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function Pt(s,t,e,i){i=i.length?Ue(i):i;let n=s.renderer.state.uniformLocations.get(e);if(i.length)if(n===void 0||n.length!==i.length)s.renderer.state.uniformLocations.set(e,i.slice(0));else{if(Oe(n,i))return;n.set?n.set(i):De(n,i),s.renderer.state.uniformLocations.set(e,n)}else{if(n===i)return;s.renderer.state.uniformLocations.set(e,i)}switch(t){case 5126:return i.length?s.uniform1fv(e,i):s.uniform1f(e,i);case 35664:return s.uniform2fv(e,i);case 35665:return s.uniform3fv(e,i);case 35666:return s.uniform4fv(e,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?s.uniform1iv(e,i):s.uniform1i(e,i);case 35671:case 35667:return s.uniform2iv(e,i);case 35672:case 35668:return s.uniform3iv(e,i);case 35673:case 35669:return s.uniform4iv(e,i);case 35674:return s.uniformMatrix2fv(e,!1,i);case 35675:return s.uniformMatrix3fv(e,!1,i);case 35676:return s.uniformMatrix4fv(e,!1,i)}}function ce(s){let t=s.split(`
`);for(let e=0;e<t.length;e++)t[e]=e+1+": "+t[e];return t.join(`
`)}function Ue(s){let t=s.length,e=s[0].length;if(e===void 0)return s;let i=t*e,n=le[i];n||(le[i]=n=new Float32Array(i));for(let r=0;r<t;r++)n.set(s[r],r*e);return n}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,i=s.length;e<i;e++)s[e]=t[e]}var zt=0;function ue(s){zt>100||(console.warn(s),zt++,zt>100&&console.warn("More than 100 program warnings - stopping logs."))}var fe=new L,Ve=1,Be=1,de=!1,W=class{constructor(t,e={}){t.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=t,this.attributes=e,this.id=Ve++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in e)this.addAttribute(i,e[i])}addAttribute(t,e){if(this.attributes[t]=e,e.id=Be++,e.size=e.size||1,e.type=e.type||(e.data.constructor===Float32Array?this.gl.FLOAT:e.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),e.target=t==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,e.normalized=e.normalized||!1,e.stride=e.stride||0,e.offset=e.offset||0,e.count=e.count||(e.stride?e.data.byteLength/e.stride:e.data.length/e.size),e.divisor=e.instanced||0,e.needsUpdate=!1,e.usage=e.usage||this.gl.STATIC_DRAW,e.buffer||this.updateAttribute(e),e.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==e.count*e.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,e.count*e.divisor);this.instancedCount=e.count*e.divisor}else t==="index"?this.drawRange.count=e.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,e.count))}updateAttribute(t){let e=!t.buffer;e&&(t.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==t.buffer&&(this.gl.bindBuffer(t.target,t.buffer),this.glState.boundBuffer=t.buffer),e?this.gl.bufferData(t.target,t.data,t.usage):this.gl.bufferSubData(t.target,0,t.data),t.needsUpdate=!1}setIndex(t){this.addAttribute("index",t)}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}setInstancedCount(t){this.instancedCount=t}createVAO(t){this.VAOs[t.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[t.attributeOrder]),this.bindAttributes(t)}bindAttributes(t){t.attributeLocations.forEach((e,{name:i,type:n})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let r=this.attributes[i];this.gl.bindBuffer(r.target,r.buffer),this.glState.boundBuffer=r.buffer;let a=1;n===35674&&(a=2),n===35675&&(a=3),n===35676&&(a=4);let h=r.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(e+c,h,r.type,r.normalized,r.stride+o,r.offset+c*l),this.gl.enableVertexAttribArray(e+c),this.gl.renderer.vertexAttribDivisor(e+c,r.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:t,mode:e=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${t.attributeOrder}`&&(this.VAOs[t.attributeOrder]||this.createVAO(t),this.gl.renderer.bindVertexArray(this.VAOs[t.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${t.attributeOrder}`),t.attributeLocations.forEach((n,{name:r})=>{let a=this.attributes[r];a.needsUpdate&&this.updateAttribute(a)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(e,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(e,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(e,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(e,this.drawRange.start,this.drawRange.count)}getPosition(){let t=this.attributes.position;if(t.data)return t;if(!de)return console.warn("No position buffer data found to compute bounds"),de=!0}computeBoundingBox(t){t||(t=this.getPosition());let e=t.data,i=t.size;this.bounds||(this.bounds={min:new L,max:new L,center:new L,scale:new L,radius:1/0});let n=this.bounds.min,r=this.bounds.max,a=this.bounds.center,h=this.bounds.scale;n.set(1/0),r.set(-1/0);for(let o=0,l=e.length;o<l;o+=i){let c=e[o],f=e[o+1],p=e[o+2];n.x=Math.min(c,n.x),n.y=Math.min(f,n.y),n.z=Math.min(p,n.z),r.x=Math.max(c,r.x),r.y=Math.max(f,r.y),r.z=Math.max(p,r.z)}h.sub(r,n),a.add(n,r).divide(2)}computeBoundingSphere(t){t||(t=this.getPosition());let e=t.data,i=t.size;this.bounds||this.computeBoundingBox(t);let n=0;for(let r=0,a=e.length;r<a;r+=i)fe.fromArray(e,r),n=Math.max(n,this.bounds.center.squaredDistance(fe));this.bounds.radius=Math.sqrt(n)}remove(){for(let t in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[t]),delete this.VAOs[t];for(let t in this.attributes)this.gl.deleteBuffer(this.attributes[t].buffer),delete this.attributes[t]}};var it=class extends W{constructor(t,{attributes:e={}}={}){Object.assign(e,{position:{size:2,data:new Float32Array([-1,-1,3,-1,-1,3])},uv:{size:2,data:new Float32Array([0,0,2,0,0,2])}}),super(t,e)}};var K=class s extends W{constructor(t,{width:e=1,height:i=1,widthSegments:n=1,heightSegments:r=1,attributes:a={}}={}){let h=n,o=r,l=(h+1)*(o+1),c=h*o*6,f=new Float32Array(l*3),p=new Float32Array(l*3),g=new Float32Array(l*2),A=c>65536?new Uint32Array(c):new Uint16Array(c);s.buildPlane(f,p,g,A,e,i,0,h,o),Object.assign(a,{position:{size:3,data:f},normal:{size:3,data:p},uv:{size:2,data:g},index:{data:A}}),super(t,a)}static buildPlane(t,e,i,n,r,a,h,o,l,c=0,f=1,p=2,g=1,A=-1,E=0,y=0){let M=E,I=r/o,z=a/l;for(let F=0;F<=l;F++){let Y=F*z-a/2;for(let v=0;v<=o;v++,E++){let U=v*I-r/2;if(t[E*3+c]=U*g,t[E*3+f]=Y*A,t[E*3+p]=h/2,e[E*3+c]=0,e[E*3+f]=0,e[E*3+p]=h>=0?1:-1,i[E*2]=v/o,i[E*2+1]=1-F/l,F===l||v===o)continue;let H=M+v+F*(o+1),q=M+v+(F+1)*(o+1),Q=M+v+(F+1)*(o+1)+1,$=M+v+F*(o+1)+1;n[y*6]=H,n[y*6+1]=q,n[y*6+2]=$,n[y*6+3]=q,n[y*6+4]=Q,n[y*6+5]=$,y++}}}};var k=1024,X=1422;function Ne(s,t,e){let i=t.trim().split(/\s+/),n=i.length;for(let r=76;r>=56;r-=2){s.font=`400 ${r}px "${e}", serif`;let a=i.map(l=>s.measureText(l).width),h=s.measureText(" ").width,o=[{cost:0,lines:[]}];for(let l=1;l<=n;l++){let c=[];for(let f=0;f<n;f++){if(!o[f])continue;let p=0;for(let g=f;g<n&&(p+=a[g]+(g===f?0:h),!(p>854));g++){let A=o[f].cost+p**2;(!c[g+1]||c[g+1].cost>A)&&(c[g+1]={cost:A,lines:[...o[f].lines,i.slice(f,g+1).join(" ")]})}}if(c[n]){if(l*r*1.6<=860||r===56)return{lines:c[n].lines,size:r};break}o=c}}throw Error("Verse contains an oversized word")}async function pe(s,t,e,i){let n=document.createElement("canvas");n.width=k,n.height=X;let r=n.getContext("2d",{willReadFrequently:!0});r.textAlign="center",r.textBaseline="middle";for(let{text:a,ref:h}of t){await new Promise(g=>setTimeout(g,0)),r.clearRect(0,0,k,X);let{lines:o,size:l}=Ne(r,a,e),c=Math.round(l*1.6),f=X/2-(o.length-1)*c/2-75;for(let g of o)r.fillText(g,k/2,f),f+=c;r.font='400 43px system-ui, "Apple SD Gothic Neo", sans-serif',r.globalAlpha=.81,r.fillText(h,k/2,f+48),r.globalAlpha=1;let p=new D(s,{image:n,minFilter:s.LINEAR_MIPMAP_LINEAR,anisotropy:8});i.push(p),p.update(),p.image=p.store.image=null}}function ge(s){let t=document.createElement("canvas");t.width=192,t.height=64;let e=t.getContext("2d");e.font="400 32px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<3;i++)e.fillText(String(i+1),32+64*i,32);return new D(s,{image:t,minFilter:s.LINEAR_MIPMAP_LINEAR})}function me(s){let t=document.createElement("canvas");t.width=k,t.height=X;let e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,k,X);let i=23,n=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<64;r++){e.setTransform(1,0,0,1,n()*k,n()*X),e.rotate(n()*Math.PI*2);let a=28+n()*88;e.strokeStyle=r%2?"#aaaaaa":"#595959",e.lineWidth=.8+n()*.75,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(a*.32,n()*14-7,a*.7,n()*18-9,a,0),e.stroke()}return new D(s,{image:t,minFilter:s.LINEAR_MIPMAP_LINEAR})}var xe=`#version 300 es
in vec2 position;
out vec2 screen;
void main(){
  screen = position;
  gl_Position = vec4(position, 0., 1.);
}`,Ee=`
precision highp float;
uniform vec2 light;
uniform float breath, morph, shape, bezel, thickness;
out vec4 color;
float hash(vec2 p){
  vec3 v = fract(p.xyx * vec3(.1031,.1030,.0973));
  v += dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float grain(){return hash(gl_FragCoord.xy)-.5;}

`,ye=`#version 300 es
${Ee}
in vec2 screen;
uniform vec2 origin, scale;
uniform float quiet, dotY, dots;
void main(){
  vec2 p = (screen-origin)/scale-light;
  vec3 sky = mix(vec3(3.,7.,15.), vec3(14.,26.,43.), screen.y*.5+.5)/255.;

  vec3 gold=vec3(1.,.815,.493);
  vec2 beam=vec2(p.x,max(abs(p.y)-.29,0.));
  float halo=exp(-dot(beam,beam)*12.);
  sky+=gold*halo*.22*(1.-morph)*breath*quiet;
  vec2 gap=abs((screen-origin)/scale+vec2(.012,.024))-vec2(shape*.5-.06,.44);
  float distanceToCase=max(length(max(gap,0.))-.06,0.);
  float lamp=exp(-distanceToCase*12.)*(1.-smoothstep(.14,.28,distanceToCase));
  sky=mix(sky,vec3(232.,176.,75.)/255.,lamp*.19*morph*breath);
  sky*=1.-.48*morph*exp(-distanceToCase*48.);
  for(int i=0;i<2;i++){
    float r=length(p-vec2(0.,dotY+(dotY-.5)*float(i)-light.y));
    float aa=max(fwidth(r),.001);
    sky+=gold*.11*exp(-r*r*1450.)*quiet*dots;
    sky=mix(sky,gold,(1.-smoothstep(.0072-aa,.0072+aa,r))*(.94-.34*float(i))*quiet*dots);
  }
  color=vec4(sky+grain()/255.,1.);
}`,ve=`#version 300 es
precision highp float;
in vec2 uv;
out vec2 paper;
out vec3 normal;
uniform vec2 center, extent;
uniform vec3 angles;
uniform float turn, depth, leaf, side, shape, morph, bezel, thickness, radius, arc;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  paper = (uv-.5)*1.016+.5;
  vec3 pos = vec3((paper.x-.5)*shape,paper.y-.5,0.);
  // Rotate into the curl axis, bend at constant arc length, rotate back.
  mat2 axis=rot(.07*turn);
  pos.xy=axis*pos.xy;
  float lengthBent=max(0.,arc-.5-pos.y);
  float theta=lengthBent/radius;
  pos.y+=lengthBent-radius*sin(theta);
  pos.z+=radius*(1.-cos(theta));
  float bow=.12*(1.-turn)*(1.-morph);
  pos.z+=bow*pos.x*pos.x;
  normal=normalize(vec3(-2.*bow*pos.x*cos(theta),sin(theta),cos(theta)));
  pos.xy=transpose(axis)*pos.xy;
  normal.xy=transpose(axis)*normal.xy;
  if(leaf>2.5){
    float cornerRadius=mix(.01,.067,morph);
    pos.xy*=1.+bezel/vec2(shape*.5,.5);
    pos.z-=leaf>3.5 ? max(.0015,thickness) : .001;
    if(side>.5){
      // Four quarter circles, each followed by a straight side.
      float k=min(132.,floor(uv.x*132.+.5));
      float corner=floor(k/33.);
      float angle=(corner+mod(k,33.)/32.)*1.57079633;
      vec2 dir=vec2(cos(angle),sin(angle));
      vec2 quadrant=sign(vec2(cos((corner+.5)*1.57079633),sin((corner+.5)*1.57079633)));
      pos.xy=quadrant*(vec2(shape*.5,.5)-cornerRadius)+dir*(cornerRadius+bezel);
      pos.z=-mix(thickness,.001,uv.y);
      normal=vec3(dir,0.);
      paper=uv;
    }
  }
  pos.yz = rot(angles.x)*pos.yz;
  normal.yz = rot(angles.x)*normal.yz;
  pos.xz = rot(-angles.y)*pos.xz;
  normal.xz = rot(-angles.y)*normal.xz;
  pos.xy = rot(angles.z)*pos.xy;
  normal.xy = rot(angles.z)*normal.xy;
  float w = 1.-pos.z*.29;
  gl_Position = vec4(center*w+extent*pos.xy,depth-pos.z*.3,w);
}`,be=`#version 300 es
${Ee}
in vec2 paper;
in vec3 normal;
uniform sampler2D ink, numbers;
uniform sampler2D screen;
uniform float layer, leaf, side, ui, screenRatio;
float noise(vec2 p){
  vec2 i=floor(p), t=fract(p);
  t=t*t*(3.-2.*t);
  return mix(mix(hash(i),hash(i+vec2(1,0)),t.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),t.x),t.y);
}
uniform sampler2D fibres;
uniform float shadow, reveal;
uniform vec2 offset;
// The 1024 x 2225 capture has verse rows at y=702..955 and the
// reference at 1014..1040. Sample those exact pixels at every stage.
// The inverse mapping becomes the identity as the screen takes shape.
vec3 reader(vec3 sheet){
  vec2 uv=vec2(paper.x,1.-paper.y);
  vec2 center=vec2(527.,871.)/vec2(1024.,2225.);
  float move=smoothstep(0.,.77,morph);
  vec2 anchor=mix(vec2(.51,.485),center,move);
  float widthScale=mix(1.115,1.,move);
  vec2 src=center+(uv-anchor)*vec2(1.,screenRatio/shape)/widthScale;
  vec2 textUV=clamp(src,vec2(.115,.30),vec2(.9,.47));
  vec3 letters=texture(screen,vec2(textUV.x,1.-textUV.y),-.38).rgb;
  vec3 app=texture(screen,paper,-.38).rgb;
  bool originalText=uv.x>.11 && uv.x<.91 && uv.y>.30 && uv.y<.477;
  bool rail=uv.x<.085 && uv.y>.15 && uv.y<.88;
  vec3 stock=vec3(245.,240.,228.)/255.;
  vec3 base=mix(sheet,stock,ui);
  // Keep the tool button below the moving reference line. It shares
  // the verse transform until both arrive at their source coordinates.
  bool tool=uv.x>.38 && uv.x<.65 && uv.y>=.477 && uv.y<.545;
  vec2 toolUV=clamp(src,vec2(.38,.477),vec2(.65,.545));
  vec3 button=texture(screen,vec2(toolUV.x,1.-toolUV.y),-.38).rgb;
  if(!originalText && !tool) base+=(app-stock)*(rail ? mix(.76,1.,ui) : ui);
  base+=(button-stock)*ui;
  vec3 density=clamp((stock-letters)/(stock-.102),0.,1.);
  vec3 printed=base+(letters-stock)+density*(stock-base);
  return printed-.13*(1.-ui)*density*step(.446,src.y);
}

void main(){
  vec3 n=normalize(normal);
  if(side>.5){
    float highlight=exp(-7.*pow(abs(paper.y-.68),2.));
    vec3 metal=vec3(.075,.091,.117)+vec3(.28,.215,.14)*highlight*(.75+.25*n.y)*smoothstep(.05,.22,n.z);
    color=vec4(metal,1.);
    return;
  }
  vec2 p=(paper-.5)*vec2(shape,1.);
  vec2 halfSize=vec2(shape*.5,.5);
  float rim=leaf>2.5 ? bezel : 0.;
  float r=mix(.01,.067,morph);
  vec2 q=abs(p)*(1.+rim/halfSize)-halfSize+r;
  float edge=r+rim-length(max(q,0.))-min(max(q.x,q.y),0.);
  float px=max(fwidth(edge),.0001);
  float alpha=smoothstep(-.64,.64,edge/px);
  if(alpha<=0.) discard;
  if(leaf==2. && morph>=1.){
    color=vec4(texture(screen,paper,-.38).rgb*alpha,alpha);
    return;
  }
  // The mature shell has no paper lighting or ink underneath its finish.
  vec3 metal=vec3(0.);
  if(leaf>2.5){
    float bevel=1.-smoothstep(.0005,.0035,edge);
    // Only the exposed front lip catches light. The rear cap and the
    // foreshortened right edge meet the wall without an extra bright rim.
    bevel*=leaf>3.5 ? 0. : 1.-smoothstep(.12,.22,p.x);
    metal=mix(vec3(.045,.058,.079),vec3(.44,.49,.54),bevel);
    metal+=vec3(.39,.27,.12)*bevel*smoothstep(-.25,.5,p.y);
    if(morph>=.56){
      color=vec4(metal*alpha,alpha);
      return;
    }
  }
  float pulp=(noise(p*8.)-.5)*.034+(noise(p*31.)-.5)*.012;
  float strand=texture(fibres,paper).r-.502;
  vec2 lamp=p-light;
  float dy=max(abs(lamp.y-.01)-.246,0.);
  float dist=length(vec2(lamp.x,dy));
  // Diffuse a narrow luminous capsule through the pulp.
  float radius=.044;
  float core=1.-smoothstep(0.,radius*3.22,dist);
  float scatter=exp(-dist*dist*9.);
  vec2 xy=p/vec2(.36,.5);
  float corners=pow(dot(xy,xy)*.5,1.65);
  vec3 ivory=vec3(247.,232.,205.)/255.;

  vec3 c=mix(ivory,vec3(228.,201.,159.)/255.,corners);
  // Blend toward warm transmitted light without clipping the core to white.
  vec3 lampColor=vec3(255.,244.,220.)/255.;
  c=mix(c,lampColor,min(1.,(.76*core+.24*scatter)*breath));
  c+=pulp+.29*strand+grain()*.012;
  if(leaf==2.){
    c=reader(c);
  }else if(leaf<2.5){
    if(gl_FrontFacing){
      c=mix(c,vec3(.097,.059,.038),texture(ink,paper).a);
    }else{
      c*=vec3(1.,.96,.89)*(.62+.37*smoothstep(-.03,.82,-n.z));
      // A trace of the type on the facing fold transmits through the curl.
      vec2 ghost=vec2(paper.x,.35-paper.y);
      c*=1.-.15*textureLod(ink,paper,1.6).a-.085*textureLod(ink,ghost,2.2).a;
    }
    float line=abs(paper.x-.05);
    float aa=fwidth(paper.x)*.6;
    float rail=(1.-smoothstep(.0023-aa,.0023+aa,line))*step(.134,paper.y)*step(paper.y,.848);
    float fill=step(.848-.714*(leaf+1.)*.13333,paper.y);
    c=mix(c,mix(vec3(.42,.35,.28),vec3(.85,.53,.11),fill),rail*(.23+.57*fill));
  }
  if(leaf<2.5 && gl_FrontFacing){
    vec2 local=(paper-vec2(.05,.861))*vec2(1024.,1422.)/64.;
    vec2 glyph=clamp(local,vec2(-.49),vec2(.49))+.5;
    float number=texture(numbers,vec2((glyph.x+leaf)/3.,glyph.y)).a;
    c=mix(c,vec3(.097,.059,.038),.68*number*(1.-ui));
  }
  if(gl_FrontFacing) c*=1.-.32*(1.-max(0.,n.z))*(1.-morph);
  vec2 gap=abs(p+offset)-vec2(.377,.524);
  gap.y=max(gap.y,reveal-p.y);
  float contact=exp(-length(max(gap,0.))/.052);
  c*=exp(-vec3(.19,.29,.42)*layer)*(1.-.4*shadow*contact);
  float glint=(1.-smoothstep(.0,1.,abs(edge/px-.45)))*(.14+.56*scatter);
  c=mix(c,vec3(1.,.81,.45),glint*(1.-morph));
  if(leaf>2.5) c=mix(c,metal,smoothstep(.01,.56,morph));
  color=vec4(c*alpha,alpha);
}`;var P=(s,t,e)=>Math.max(t,Math.min(e,s));function S(s){return s=P(s,0,1),s*s*(3-2*s)}function Ce(s,t,e){let i=.5*Math.cos(s)-.014699999999999998*Math.sin(s),n=.5*Math.sin(s)+.12*.35**2*Math.cos(s);function r(a){let h=a*Math.cos(t)+n*Math.sin(t),o=n*Math.cos(t)-a*Math.sin(t);return(i*Math.cos(e)+h*Math.sin(e))/(1-.29*o)}return Math.max(r(-.35),r(.35))}async function os(s,{verses:t,font:e,phone:i,onprogress:n=()=>{}}){let r=s.getContext("webgl2",{alpha:!1,antialias:!0});if(!r)throw Error("WebGL2 unavailable");let a=s.clientWidth||1,h=s.clientHeight||1,o=new et({canvas:s,width:a,height:h,antialias:!0}),l=[],c=[],f=[],p={};function g(u){for(let d in u)(p[d]??={}).value=u[d]}function A(u,d,_){let m=new st(r,{vertex:u,fragment:d,uniforms:p,depthTest:_,depthWrite:_,cullFace:!1});f.push(m);for(let x of[m.vertexShader,m.fragmentShader])if(r.deleteShader(x),!r.getShaderParameter(x,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(x));if(!r.getProgramParameter(m.program,r.LINK_STATUS))throw Error(r.getProgramInfoLog(m.program));return m}let E=!1,y=!1,M,I,z=0,F=0,Y=0,v=0,U=0,H=0,q=0,Q=0,$=0,Ut=2,Ot=1,Dt=0,Vt=null,V=0;function rt(){if(!y){ut(!1),y=!0,s.removeEventListener("webglcontextlost",Bt);for(let u of f)u.remove();for(let u of[...l,...c])r.deleteTexture(u.texture)}}function Bt(){rt(),s.dispatchEvent(new CustomEvent("scenelost"))}s.addEventListener("webglcontextlost",Bt,{once:!0});let nt,G,at,ht,ot;try{nt=A(xe,ye,!1),G=A(ve,be,!0),G.setBlendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let u=me(r),d=ge(r);l.push(u,d),g({fibres:u,numbers:d}),at=new it(r),ht=new K(r,{heightSegments:96,widthSegments:32}),ot=new K(r,{widthSegments:132}),f.push(at,ht,ot);let _=new Image;if(_.src=i,await Promise.all([_.decode(),document.fonts.load(`400 64px "${e}", serif`,t.slice(0,2).map(x=>x.text).join(" "))]),y||r.isContextLost()||(await pe(r,t.slice(0,2),e,c),y||r.isContextLost()))throw Error("WebGL context lost during initialization");let m=new D(r,{image:_,minFilter:r.LINEAR_MIPMAP_LINEAR,anisotropy:8});l.push(m),g({screen:m,screenRatio:_.naturalWidth/_.naturalHeight})}catch(u){throw rt(),u}function lt(){let u=a/h,d=u>=1,_=Math.min(3,Math.floor(v)+S((v%1-.22)/.56)),m=Math.max(0,1-_),x=Math.max(0,Math.floor(_)-1),R=Math.max(0,_-x-1),T=Math.max(0,v-3),B=S(T/.94),ft=S(T/.45),Ae=S(T/.73),dt=p.screenRatio.value,_e=.72+(dt-.72)*B,Ct=.012*S((T-.23)/.53),kt=.045*S((T-.45)/.4),Fe=Math.min(.61*u,.755),pt=d?.78+m*(Fe-.78):Math.min(.74,.84*u/.72),we=d?Math.min(.786,380/h/(dt+.024)):Math.min(.8*a,340)/h/dt,w=pt+(we-pt)*B,gt=d?.4*m+.42*Ae:0,qt=H*.175+.004*Math.sin(z*.47),Gt=-q*.085+.003*Math.cos(z*.47),Wt=(1-B)*(1-.55*m),mt=-.48*Gt*Wt-(d?.065:.2)*m,xt=qt*.49*Wt-(d?.384:0)*m-(d?.244:.043)*B,Et=(d?-.058:-.025)*m,N=.065*(1-m);if(d){let b=.524+.018*m,O=.524+(.045+.052*m)*(1-ft),C=Math.max(1,h-84);w=Math.min(w,C/h/(b+O));let At=h*(.5+.0255*m+.016*(1-m)*(1-B));N=1-2*P(At,69+b*w*h,h-15-O*w*h)/h}else if(m){let b=Math.max(.56,Dt/h);N+=m*(1-2*(b+w*Ce(mt,xt,Et)))}else{let b=Vt??.39*h,O=(.935-pt)*.5;N=1-2*(O+(b/h-O)*S(T/.47))-w*(1+2*Ct+.003*B)}let Te=h*((1-N)*.5-w*(d?.558:.576)),Se=d?S((Te-62)/10):1,j=[2*w/u,2*w],yt=Math.sin(Math.PI*R),Xt=R*(1+w+.12)-.115*w*yt,vt=.165,bt=.435*yt,Me=Xt/(2*w)+bt-.5-vt*Math.sin(Math.min(Math.PI/2,bt/vt));g({radius:vt,dotY:d?.525:.536,origin:[gt,N],scale:j,light:[qt,Gt],morph:B,shape:_e,bezel:Ct,thickness:kt,ui:S((T-.35)/.56),dots:Se*(1-S(T/.3)),quiet:d?1:1-m*.94,breath:1+.019*Math.sin(z*.78)}),o.setViewport(r.drawingBufferWidth,r.drawingBufferHeight),o.setDepthMask(!0),r.clear(r.DEPTH_BUFFER_BIT),nt.use(),at.draw({program:nt});for(let b=Math.min(4,x+3);b>=x;b--){if(b===x+3&&!R)continue;let O=P(b-x-R,0,2),C=O*(1-ft),At=1-.047*C,_t=.034+.049*m*Number(d),Ft=b===x&&R>0;g({reveal:b===x+1?Me:-1,offset:[_t,-.047],shadow:b===x?0:b===x+1?1-S(R*1.6):1,ink:c[Math.min(b,1)],leaf:b,layer:O,turn:Ft?yt:0,arc:Ft?bt:0,center:[gt+j[0]*C*_t,N-j[1]*C*.047+(Ft?Xt:0)],angles:[mt,xt,Et-.012*C],side:0,depth:(b-x-R)*.19*(1-ft),extent:j.map(Re=>Re*At)}),G.use(),ht.draw({program:G}),b===3&&kt>.001&&(g({side:1,center:[gt,N],extent:j,angles:[mt,xt,Et],depth:0}),G.use(),ot.draw({program:G}))}n(v)}function ct(u,d,_){y||(a=Math.max(1,u),h=Math.max(1,d),Ot=_,o.dpr=P(_,1,Math.min(Ut,a>=h?1.75:2)),o.setSize(a,h),s.style.width=s.style.height="",E&&lt())}function Nt(u){if(!E)return;let d=I==null?0:u-I;I=u,z+=d/1e3;let _=1-Math.exp(-d/105),m=U-v,x=.034;V=P(V,Math.min(0,x*m),Math.max(0,x*m));let R=Math.exp(-x*d),T=(V-x*m)*d;v=U+(T-m)*R,V=(V-x*T)*R,Math.abs(U-v)<1e-5&&(v=U,V=0),H+=(Q-H)*_,q+=($-q)*_,Y+=d,d&&++F>=60&&(Y/F>22&&o.dpr>1&&(Ut=Math.max(1,o.dpr-.25),ct(a,h,Ot)),F=Y=0),lt(),E&&(M=requestAnimationFrame(Nt))}function ut(u){y||E===u||(E=u,I=null,u?M=requestAnimationFrame(Nt):cancelAnimationFrame(M))}return ct(a,h,window.devicePixelRatio),ut(!0),{setHeroTop(u){Dt=u},setPhoneTop(u){Vt=u},setProgress(u){U=P(u,0,4)},jump(u){V=0,v=U=P(u,0,4),y||lt()},setPointer(u,d){Q=P(u,-1,1),$=P(d,-1,1)},resize:ct,setActive:ut,destroy:rt}}export{os as createVerseScene};
