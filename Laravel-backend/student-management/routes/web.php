<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\CourseController;


Route::get('/', function () {
    return view('welcome');
});


Route::get('/std',[StudentController::class,'index']);  

Route::get('/show/{id}',[CourseController::class,'show']);  