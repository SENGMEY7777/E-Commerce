<template>
    <div class="container mt-4">
        <div class="row">
            <div class="col-12">
                <div class="card p-0">
                    <div class="card-img">
                        <img src="@/assets/img/banner-img.jpg" alt="">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
</script>

<style scoped>
.container {
    border-radius: 10px;
    height: 400px;
}

.container .card {
    background-color:  transparent;
    border: none;
    margin-bottom: 20px;
}
.container .card .card-img img {
    width: 100%;
    border-radius: 10px;
    height: 400px;
    object-fit: cover;
    background-color: none;
}
</style>