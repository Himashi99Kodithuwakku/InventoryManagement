<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()

    {
        Schema::create('products', function (Blueprint $table) {
            $table->string('productId', 10)->primary();
            $table->string('productName', 100);
            $table->decimal('price', 10, 2);
            $table->string('categoryId', 10)->nullable();

            $table->foreign('categoryId')->references('categoryId')->on('categories')
                ->onDelete('cascade')->onUpdate('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('products');
    }
};
