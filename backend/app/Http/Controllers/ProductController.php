<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with('category')->get();
        return response()->json($products);
    }

    public function store(Request $request)
    {
        $request->validate([
            'productName' => 'required|string',
            'categoryId' => 'required|string',
            'price' => 'required|numeric',
            'stockQuantity' => 'required|integer',
        ]);

    
        $lastProduct = Product::orderBy('productId', 'desc')->first();

        if ($lastProduct) {
        
            $lastNumber = (int) substr($lastProduct->productId, 1);
            $newNumber = $lastNumber + 1;
        } else {
           
            $newNumber = 1;
        }


        $newProductId = 'P' . str_pad($newNumber, 3, '0', STR_PAD_LEFT);

        $product = Product::create([
            'productId' => $newProductId,
            'productName' => $request->productName,
            'categoryId' => $request->categoryId,
            'price' => $request->price,
            'stockQuantity' => $request->stockQuantity,
        ]);

        $product = Product::with('category')->find($product->productId);

        return response()->json($product, 201);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'productName' => 'required|string',
            'categoryId' => 'required|string',
            'price' => 'required|numeric',
            'stockQuantity' => 'required|integer',
        ]);

        $product = Product::findOrFail($id);

        $product->update([
            'productName' => $request->productName,
            'categoryId' => $request->categoryId,
            'price' => $request->price,
            'stockQuantity' => $request->stockQuantity,
        ]);

        return response()->json($product);
    }

    public function destroy($id)
    {
     
        $product = Product::where('productId', $id)->firstOrFail();
        $product->delete();

        return response()->json(['message' => 'Product deleted successfully']);
    }
}
