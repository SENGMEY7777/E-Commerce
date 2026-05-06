<template>
    <div class="container">
        <div class="row">
            <div class="col-2">
                <AsideComponent></AsideComponent>
            </div>
            <div class="col-10">
                <CardProductComponent></CardProductComponent>
            </div>
        </div>
    </div>
</template>

<script setup>
import AsideComponent from '../components/common/AsideComponent.vue';
import CardProductComponent from '../components/common/CardProductComponent.vue';
</script>