<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $primaryKey = 'productId';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'productId',
        'productName',
        'categoryId',
        'price',
        'stockQuantity',
    ];

    public $timestamps = false; 

    public function category()
{
    return $this->belongsTo(Category::class, 'categoryId', 'categoryId');
}
}
