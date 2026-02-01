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
        Schema::create('orders', function (Blueprint $table) {
            $table->string('orderId', 10)->primary();
            $table->string('customerId', 10)->nullable();
            $table->string('productId', 10)->nullable();
            $table->integer('quantity');
            $table->timestamp('orderDate')->useCurrent();

            $table->foreign('customerId')->references('customerId')->on('customers')
                ->onDelete('cascade')->onUpdate('cascade');
            $table->foreign('productId')->references('productId')->on('products')
                ->onDelete('cascade')->onUpdate('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('orders');
    }
};
