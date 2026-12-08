function Student(name, email, course, fname){
    this.sudentname=name
    this.email=email
    this.course=course
    this.greet=function(fname){
        console.log(`Welcome ${this.sudentname} ${fname}`);
    }
}

var data= new Student("Faiza", "gmail.com", "WD")
data.greet("Saleem")