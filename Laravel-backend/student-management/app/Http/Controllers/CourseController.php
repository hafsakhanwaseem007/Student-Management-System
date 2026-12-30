<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;
use  App\Http\Resources\CourseResource;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class CourseController extends Controller
{

public function  index(){
$courses=Course::all();
return  CourseResource::collection($courses);
}

    public function show($id){
        try{
              $course=Course::with('students')->findOrFail($id);
        return new CourseResource($course);
        } catch(ModelNotFoundException $e){
            return response()->json([
          'msg' => 'not found'
            ],402);
        }
      
    }
    public function store(Request $request){
$validate=$request->validate([
'course_name' => 'required|min:3|unique:courses,course_name',
'description' => 'nullable',
'duration' => 'required'
]);
$course=Course::create($validate);

return (new CourseResource($course))
->response()->setStatusCode(201);
    }

public function update(Request $request,$id){
    $course=Course::with('students')->findOrFail($id);
$validate=$request->validate([
'course_name' => 'required|min:3|unique:courses,course_name,' . $id,
        'description' => 'nullable',
        'duration' => 'required'
]);
$course->update($validate);

return (new CourseResource($course))->response()->setStatusCode(201);
}
public function destroy($id){
    $course = Course::findOrFail($id);
    $course->delete();

    return response()->json([
        'success' => true,
        'message' => 'Course deleted successfully'
    ], 200);
}
}
