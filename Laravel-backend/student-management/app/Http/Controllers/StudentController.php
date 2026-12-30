<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Student;

use App\Models\Course;

use App\Http\Resources\StudentResource;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class StudentController extends Controller
{

// public function show(){
// $std=Student::with('courses')->get();
// return StudentResource::collection($std);
// }

public function show($id){  
    try{
        $std=Student::with('courses')->findOrFail($id);
         return new StudentResource($std);
    } catch(ModelNotFoundException $e){
  return response()->json([
            'message' => 'Student not found'
        ], 404);
    }

   }

public function store(Request $request){
      
$validate=$request->validate([
'name' => 'required|min:3',
'email' => 'required|email|unique:students,email',
'phone' => 'nullable',
'age' => 'required|integer|min:1'
]);
$std=Student::create($validate);
return response()->json([
'success' => true,
'message' => 'std Created Successfully',
'data' => new StudentResource($std)
]);
   }



   public function update(Request $request, $id){

      $std=Student::with('courses')->findOrFail($id);
      $validate=$request->validate([
 'name' => 'required|min:3',
        'email' => 'required|email|unique:students,email,' . $id,
        'phone' => 'nullable',
        'age' => 'required|integer|min:1',
      ]);
      $std->update($validate);
      return  new StudentResource($std);
   }


   public function destroy($id){
$std=Student::findOrFail($id);
$std->delete();
return response()->json([
'data' => $std,
'msg' => 'has been Deleted'
],200);  
   }


   public function search(Request $request){
      $std=Student::with('courses')
      ->when($request->search,function($query,$search){
$query->where('name','like',"%{$search}%")
->orWhere('email','like',"%{$search}%"); 
})->get();
return response()->json([
'message' => 'Search Result',
'data' => $std
],200);  
}


public function filter(Request $request){
$std=Student::with('courses')

->when($request->age,function($query,$age){
$query->where('age',$age);
})

->when($request->course,function($query,$course){
$query->whereHas('courses',function($q) use ($course){
$q->where('course_name',$course);
});

})->get();

    return response()->json([
        'message' => 'Filtered students',
        'data' => $std
    ], 200);
}


public function sort(Request $request){

$sortBy=$request->sort_by ?? 'id';
$direaction=$request->direction ?? 'desc';

if(!in_array($sortBy,['id','name','age'])){
   return response()->json([
'msg' => 'Invalid sorting Field'
   ],422);
}

if(!in_array($direaction,['asc','desc'])){
     return response()->json([
            'message' => 'Invalid sorting direction'
        ], 422);
}

$std=Student::with('courses')
->orderBy($sortBy,$direaction)
->get();

 return response()->json([
        'message' => 'Students sorted successfully',
        'data' => $std
    ], 200);
}


public function pagination(Request $request){
$perpage=$request->per_page ?? 5;

$std=Student::with('courses')
->paginate($perpage);
return response()->json([
        'message' => 'Students fetched successfully',
        'data' => $std
    ], 200);
}


public function stdList(Request $request)
{
    $students = Student::with('courses')

        // Search
        ->when($request->search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        })

        // Age Filter
        ->when($request->age, function ($query, $age) {
            $query->where('age', $age);
        })

        // Course Filter
        ->when($request->course, function ($query, $course) {
            $query->whereHas('courses', function ($q) use ($course) {
                $q->where('course_name', $course);
            });
        })

        // Sorting
        ->orderBy(
            $request->sort_by ?? 'id',
            $request->direction ?? 'desc'
        )

        // Pagination
        ->paginate($request->per_page ?? 5);

    return response()->json([
        'message' => 'Students fetched successfully',
        'data' => $students
    ], 200);
}

}