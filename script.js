
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";


// ==========================================
// INTRO — FORMSTREET LETTERS
// ==========================================

const title = document.getElementById("introTitle");

"FORMSTREET".split("").forEach((letter, index) => {

    const span = document.createElement("span");

    span.textContent = letter;

    span.style.setProperty("--i", index);

    title.appendChild(span);

});


// REMOVE INTRO

setTimeout(() => {

    document.getElementById("intro")?.remove();

}, 5500);


// ==========================================
// FALLING SHOPPING CARTS
// ==========================================

const falling = document.getElementById("fallingCarts");

for (let i = 0; i < 24; i++) {

    const cart = document.createElement("span");

    cart.textContent = "🛒";

    cart.style.left = Math.random() * 100 + "%";

    cart.style.animationDuration =
        (9 + Math.random() * 15) + "s";

    cart.style.animationDelay =
        (-Math.random() * 20) + "s";

    cart.style.fontSize =
        (15 + Math.random() * 18) + "px";

    falling.appendChild(cart);

}


// ==========================================
// CLOTHING PRODUCTS
// ==========================================

const clothes = [

    {
        name: "CLOTHING 01",
        price: 700,
        image: "clothes1.jpg"
    },

    {
        name: "CLOTHING 02",
        price: 700,
        image: "clothes2.jpg"
    },

    {
        name: "CLOTHING 03",
        price: 750,
        image: "clothes3.jpg"
    },

    {
        name: "CLOTHING 04",
        price: 750,
        image: "clothes4.jpg"
    },

    {
        name: "CLOTHING 05",
        price: 750,
        image: "clothes5.jpg"
    },

    {
        name: "CLOTHING 06",
        price: 750,
        image: "clothes6.jpg"
    },

    {
        name: "CLOTHING 07",
        price: 750,
        image: "clothes7.jpg"
    },

    {
        name: "CLOTHING 08",
        price: 750,
        image: "clothes8.jpg"
    }

];


// ==========================================
// BAGS PRODUCTS
// ==========================================

const bags = [

    {
        name: "BAG 01",
        price: 1100,
        image: "bag1.jpg"
    },

    {
        name: "BAG 02",
        price: 1100,
        image: "bag2.jpg"
    },

    {
        name: "BAG 03",
        price: 1100,
        image: "bag3.jpg"
    },

    {
        name: "BAG 04",
        price: 1100,
        image: "bag4.jpg"
    },

    {
        name: "BAG 05",
        price: 1100,
        image: "bag5.jpg"
    },

    {
        name: "BAG 06",
        price: 1100,
        image: "bag6.jpg"
    },

    {
        name: "BAG 07",
        price: 1100,
        image: "bag7.jpg"
    },

    {
        name: "BAG 08",
        price: 1100,
        image: "bag8.jpg"
    }

];


// ==========================================
// CREATE PRODUCT CARD
// ==========================================

function createProduct(product) {

    const card = document.createElement("article");

    card.className = "product";


    // IMAGE

    const imageBox = document.createElement("div");

    imageBox.className = "product-image";


    const image = document.createElement("img");

    image.src = "images/" + product.image;

    image.alt = product.name;


    image.onerror = function () {

        const placeholder = document.createElement("div");

        placeholder.className = "image-placeholder";

        placeholder.textContent = "ADD YOUR IMAGE";

        this.parentElement.appendChild(placeholder);

        this.remove();

    };


    // PREORDER LABEL

    const preorder = document.createElement("div");

    preorder.className = "preorder";

    preorder.textContent = "PREORDER";


    imageBox.append(image, preorder);


    // PRODUCT INFO

    const info = document.createElement("div");

    info.className = "product-info";


    const name = document.createElement("h4");

    name.textContent = product.name;


    // BOTTOM

    const bottom = document.createElement("div");

    bottom.className = "product-bottom";


    // PRICE

    const price = document.createElement("div");

    price.className = "price";

    price.textContent = product.price + " сом";


    // ORDER BUTTON

    const order = document.createElement("a");

    order.className = "order-btn";

    order.textContent = "ЗАКАЗАТЬ ↗";

    order.href = "https://t.me/eldiarz";

    order.target = "_blank";

    order.rel = "noopener noreferrer";


    bottom.append(price, order);

    info.append(name, bottom);

    card.append(imageBox, info);


    return card;

}


// ==========================================
// INFINITE SLIDER
// ==========================================

function renderProducts(products, trackId) {

    const track = document.getElementById(trackId);

    // Duplicate products for endless animation

    const allProducts = [...products, ...products];

    allProducts.forEach(product => {

        track.appendChild(createProduct(product));

    });

}


renderProducts(clothes, "clothesTrack");

renderProducts(bags, "bagsTrack");


// ==========================================
// REAL 3D MODEL — THREE.JS
// ==========================================

const canvas = document.getElementById("model3D");

if (canvas) {

    // SCENE

    const scene = new THREE.Scene();


    // CAMERA

    const camera = new THREE.PerspectiveCamera(
        35,
        1,
        0.1,
        1000
    );

    camera.position.set(0, 0, 7);


    // RENDERER

    const renderer = new THREE.WebGLRenderer({

        canvas: canvas,

        alpha: true,

        antialias: true

    });

    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio, 2)

    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;


    // ==================================
    // LIGHTING
    // ==================================

    const ambient = new THREE.AmbientLight(

        0xffffff,

        2

    );

    scene.add(ambient);


    // MAIN WHITE LIGHT

    const whiteLight = new THREE.DirectionalLight(

        0xffffff,

        3

    );

    whiteLight.position.set(4, 5, 6);

    scene.add(whiteLight);


    // SIDE LIGHT

    const rimLight = new THREE.PointLight(

        0xffffff,

        25,

        30

    );

    rimLight.position.set(-4, 2, 3);

    scene.add(rimLight);


    // SECOND LIGHT

    const secondLight = new THREE.PointLight(

        0xffffff,

        15,

        30

    );

    secondLight.position.set(4, -3, -2);

    scene.add(secondLight);


    // ==================================
    // LOAD REAL GLB MODEL
    // ==================================

    const loader = new GLTFLoader();

    let model = null;


    loader.load(

        "./formstreet_3d_model(1).glb",


        function (gltf) {

            model = gltf.scene;


            // GET MODEL DIMENSIONS

            const box = new THREE.Box3().setFromObject(model);

            const center = box.getCenter(
                new THREE.Vector3()
            );

            const size = box.getSize(
                new THREE.Vector3()
            );


            // AUTOMATIC MODEL SCALE

            const maxDimension = Math.max(

                size.x,

                size.y,

                size.z

            );


            const scale = 3.5 / maxDimension;

            model.scale.setScalar(scale);


            // CENTER MODEL CORRECTLY

            model.position.copy(center).multiplyScalar(-scale);


            // ADD MODEL

            scene.add(model);


            console.log("FORMSTREET 3D MODEL LOADED");

        },


        function (progress) {

            if (progress.total > 0) {

                console.log(

                    "3D loading:",

                    Math.round(
                        progress.loaded / progress.total * 100
                    ) + "%"

                );

            }

        },


        function (error) {

            console.error(

                "3D MODEL ERROR:",

                error

            );

        }

    );


    // ==================================
    // RESPONSIVE 3D
    // ==================================

    function resize3D() {

        const width = canvas.clientWidth;

        const height = canvas.clientHeight;


        if (!width || !height) return;


        renderer.setSize(

            width,

            height,

            false

        );


        camera.aspect = width / height;

        camera.updateProjectionMatrix();

    }


    window.addEventListener("resize", resize3D);

    resize3D();


    // ==================================
    // ANIMATION
    // ==================================

    const clock = new THREE.Clock();


    function animate() {

        requestAnimationFrame(animate);

        const time = clock.getElapsedTime();


        if (model) {

            // SLOW ROTATION

            model.rotation.y += 0.003;


            // GENTLE FLOATING

            model.position.y += Math.sin(time * 0.8) * 0.0008;

        }


        renderer.render(scene, camera);

    }


    animate();

}
