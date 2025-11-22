<!DOCTYPE html>
<html>
<head>
  <title>Multiplication Table</title>
</head>
<body>
  <p id="output"></p>

  <script>
    function input(str){
      let badWords=["bad","stupid","ugly"];
      str=str.trim();
      let b=str.toLowerCase();
      for(let i=0;i<badWords.length;i++){
        b=b.replaceAll(badWords[i],"***");
      }
      
      

      

      return b;
      
    }
    console.log(input("Lohit is ugly and stupid ,bad"));
    
  </script>
</body>
</html>
