import { LinkedList } from "./linked-list.js";

const list = new LinkedList;

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.prepend("mouse");
list.removeAt(3);
list.insertAt("shark", 3);
console.log(list.contains("cat"));
console.log(list.toString());
