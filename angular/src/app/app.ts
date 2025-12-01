import {
    Component,
    ElementRef,
    AfterViewInit,
    ViewChild,
    OnDestroy,
} from '@angular/core';

import * as THREE from 'three';
import { OrbitControls } from 'three-stdlib';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    styleUrls: ['./app.css'],
})
export class App implements AfterViewInit, OnDestroy {
    @ViewChild('container', { static: true }) container!: ElementRef;

    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private renderer!: THREE.WebGLRenderer;
    private controls!: OrbitControls;
    private animationId: any;

    private techLogos = [
        { name: 'Angular', file: 'assets/angular-icon.svg' },
        { name: '.NET', file: 'assets/dotnet-icon.svg' },
        { name: 'TypeScript', file: 'assets/typescript-icon.svg' },
        { name: 'CSS', file: 'assets/css-icon.svg' },
        { name: 'Bootstrap.js', file: 'assets/bootstrap-5-icon.svg' },
        { name: 'C#', file: 'assets/c-sharp-icon.svg' },
        { name: 'HTML', file: 'assets/html-icon.svg' },
        { name: 'AG-Grid', file: 'assets/ag-grid-icon.png' },
        { name: 'Entity Framework', file: 'assets/entity-framework-icon.svg' },
    ];

    private logoMeshes: THREE.Mesh[] = [];

    ngAfterViewInit(): void {
        this.initScene();
        this.addLogos();
        this.animate();
    }

    ngOnDestroy(): void {
        cancelAnimationFrame(this.animationId);
        this.renderer.dispose();
    }

    private initScene() {
        const width = this.container.nativeElement.clientWidth;
        const height = this.container.nativeElement.clientHeight;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        this.camera.position.set(0, 2, 8);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(width, height);
        this.container.nativeElement.appendChild(this.renderer.domElement);

        // Controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;

        // Lights
        const light = new THREE.AmbientLight(0xffffff, 1.2);
        this.scene.add(light);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1);
        dirLight.position.set(3, 5, 5);
        this.scene.add(dirLight);

        // Resize handling
        window.addEventListener('resize', () => this.onResize());
    }

    private addLogos() {
        const radius = 4;
        const angleStep = (Math.PI * 2) / this.techLogos.length;

        const loader = new THREE.TextureLoader();

        this.techLogos.forEach((logo, i) => {
            const texture = loader.load(logo.file);

            const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
            });

            const geometry = new THREE.PlaneGeometry(1.5, 1.5);

            const mesh = new THREE.Mesh(geometry, material);

            const angle = i * angleStep;
            mesh.position.set(
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
            );

            mesh.lookAt(new THREE.Vector3(0, 0, 0)); // Always face center

            this.scene.add(mesh);
            this.logoMeshes.push(mesh);
        });
    }

    private animate = () => {
        this.animationId = requestAnimationFrame(this.animate);

        // Rotate logos slowly around the center
        this.logoMeshes.forEach((mesh) => {
            mesh.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.002);
            mesh.lookAt(0, 0, 0);
        });

        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    };

    private onResize() {
        const width = this.container.nativeElement.clientWidth;
        const height = this.container.nativeElement.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}