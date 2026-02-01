<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class User extends Model
{
    use HasFactory;
    protected $primaryKey = 'userId';
    public $incrementing = false; 
    protected $keyType = 'string';
    public $timestamps = true;

    protected $fillable = [
        'userId',
        'username',
        'password',
        'role',
    ];

    protected $hidden = [
        'password',
    ];
}
