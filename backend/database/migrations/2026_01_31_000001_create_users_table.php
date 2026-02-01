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
        Schema::create('users', function (Blueprint $table) {
            $table->string('userId', 10)->primary();
            $table->string('username', 50);
            $table->string('password');
            $table->string('role', 20)->default('user');
           $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('users');
    }
};
