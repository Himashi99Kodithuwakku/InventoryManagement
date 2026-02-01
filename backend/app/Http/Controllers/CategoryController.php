<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use Illuminate\Support\Str; 

class CategoryController extends Controller
{
  
    public function index()
    {
        return response()->json(Category::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|unique:categories,categoryName', 
        ]);


          // Get the last category ID
        $lastCategory = Category::orderBy('categoryId', 'desc')->first();

        if ($lastCategory) {
            // Extract the number from last ID, e.g. "CAT05" => 5
            $lastNumber = (int) substr($lastCategory->categoryId, 3);
            $newNumber = $lastNumber + 1;
        } else {
            $newNumber = 1; // first category
        }

        // Format as CAT01, CAT02, etc.
        $newCategoryId = 'CAT' . str_pad($newNumber, 2, '0', STR_PAD_LEFT);

         $category = Category::create([
            'categoryId' =>  $newCategoryId, 
            'categoryName' => $request->name
        ]);

        return response()->json($category, 201);
    }

    public function destroy($id)
    {
        $category = Category::where('categoryId', $id)->firstOrFail();
        $category->delete();

        return response()->json(['message' => 'Category deleted successfully']);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'categoryName' => 'required|string'
        ]);

        $category = Category::findOrFail($id);
        $category->update([
            'categoryName' => $request->categoryName
        ]);

        return response()->json($category);
    }

}
