<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    
    public function up()

        {
        Schema::create('customers', function (Blueprint $table) {
            $table->string('customerId', 10)->primary();
            $table->string('customerName', 100);
            $table->string('telephoneNo', 10)->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down()
    {
        Schema::dropIfExists('customers');
    }
};
