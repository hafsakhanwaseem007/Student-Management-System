<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Student;
class StudentCourseController extends Controller
{
    //

public function assignCourse(Request $request, $id){

$validate=$request->validate([
'course_id' => 'required|array',
'course_id.*' => 'exists:courses,id'
]);

$std=Student::findOrFail($id);

$std->courses()->syncWithoutDetaching($validate['course_id']);
 return response()->json([
        'message' => 'Courses assigned successfully',
        'data' => $std->load('courses')
    ], 200);
    }

public function removeCourse(Request $request, $id){
$validate=$request->validate([
'course_id' => 'required|exists:courses,id'
]);

$std=Student::findOrFail($id);
$std->courses()->detach($validate['course_id']);
return response()->json([
        'message' => 'Course removed successfully',
        'data' => $std->load('courses')
    ], 200);
}

// sync() automatically purani relationships remove karke selected courses assign kar dega. Student aur Course ke original records delete nahi honge. 

public function syncCourse(Request $request , $id){
$validate=$request->validate([
'course_id' => 'required|array',
'course_id.*' => 'exists:courses,id'
]);
$std=Student::findOrFail($id);
$std->courses()->sync($validate['course_id']);

    return response()->json([
        'message' => 'Courses synced successfully',
        'data' => $std->load('courses')
    ], 200);
}
}



