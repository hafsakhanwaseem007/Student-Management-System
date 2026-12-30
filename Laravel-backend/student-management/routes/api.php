<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\StudentCourseController;
use App\Http\Controllers\Api\AuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// std protected routes 

Route::middleware('auth:sanctum')->group(function(){

Route::post('/store',[StudentController::class,'store']);
Route::get('/stdList',[StudentController::class,'stdList']);
Route::get('/pagination',[StudentController::class,'pagination']);
Route::get('/sort',[StudentController::class,'sort']);
Route::get('/filter',[StudentController::class,'filter']);
Route::get('/search',[StudentController::class,'search']);
Route::get('/show/{id}',[StudentController::class,'show']);
Route::put('/updatestd/{id}',[StudentController::class,'update']);
Route::delete('/destroy/{id}',[StudentController::class,'destroy']);



Route::get('/index',[CourseController::class,'index']);

Route::get('/courses/{id}', [CourseController::class, 'show']);

Route::post('/coursecreate',[CourseController::class,'store']);

Route::put('/update/{id}',[CourseController::class,'update']);

Route::delete('/delete/{id}',[CourseController::class,'destroy']);

Route::post('/students/{id}/assign-courses', [StudentCourseController::class, 'assignCourse']);

Route::post('/removeCourse/{id}',[StudentCourseController::class,'removeCourse']);

Route::put('/syncCourse/{id}',[StudentCourseController::class,'syncCourse']);
});

Route::middleware('auth:sanctum')->group(function(){
Route::get('/profile',function(Request $request){
return response()->json([
    'msg' => true ,
'user' => $request->user()
]);
});
});

Route::post('/register',[AuthController::class,'register']);
Route::post('/login',[AuthController::class,'login'])->name('login');
Route::middleware('auth:sanctum')->group(function(){
Route::post('/logout',[AuthController::class,'logout']);
});
