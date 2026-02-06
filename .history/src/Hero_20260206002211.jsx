import React, { useEffect, useRef } from 'react'
import * as THREE from "three"
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const Hero = () => {
const ref=useRef();

    useEffect(()=>{
        const scene=new THREE.Scene();
        const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
        scene.add(camera);
        camera.position.z=3;

        const renderer=new THREE.WebGLRenderer();
        renderer.setSize(window.innerWidth,window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.physicalCorrectLights=true;
        renderer.outputColorSpace=THREE.SRGBColorSpace;
        ref.current.appendChild(renderer.domElement);

        const textureloader=new THREE.TextureLoader();
        const texture=textureloader.load("/noise.jpeg");
        const geometry=new THREE.BoxGeometry(4.9,2.4,3);
        const materials=new THREE.ShaderMaterial({
            uniforms:{
                uTexture:{value:texture}
            },
            vertexShader:`
            varying vec2 vUv;
            void main(){
            vUv=uv;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
            }
            `,
            fragmentShader:`
            varying vec2 vUv;
            uniform sampler2D uTexture;
            void main(){
            vec4 color=texture2D(uTexture,vUv);
            gl_FragColor=color;
            }
            `
        })
        const cube=new THREE.Mesh(geometry,materials);
        scene.add(cube);

        function createanother(){
        const geo=new THREE.CircleGeometry(0.5,16);
        const mat=new THREE.MeshPhysicalMaterial({
            color:0xffffff,
            thickness:2,
            ior:2.5,
            roughness:0,
            metalness:0,
            transparent:true,
            transmission:1,
            envMapIntensity:1
        });
        const mesh=new THREE.Mesh(geo,mat);
        mesh.scale.set(0.5,0.5,0.5);
        mesh.position.z=1.5;
        if(mesh.position.x<=-2&&mesh.position.x>2){
            mesh.position.x-=0.3;
        }
        return mesh;
        }
        
        const array=[];
        for(let i=0;i<15;i++){
            let mesh=createanother();
            scene.add(mesh);
            mesh.position.set(Math.random()*5-2.5,Math.random()*2-1,1.5);
            array.push(mesh);
        }

        scene.add(new THREE.AmbientLight(0xffffff,1));
        const dirlight=new THREE.DirectionalLight(0xffffff,10);
        dirlight.position.set(5,5,5);
        scene.add(dirlight);
        const controls=new OrbitControls(camera,renderer.domElement);

        setInterval(() => {
             array.forEach(a=>{
               a.position.set(
                Math.random()*5-2.5,
                Math.random()*2-1,
                1.5
               )
            })
        }, 1000);

        function animate(){
            requestAnimationFrame(animate);
            renderer.render(scene,camera);
            controls.update();
        }
        animate();
    })
  return (
    <div ref={ref}>
      
    </div>
  )
}

export default Hero
