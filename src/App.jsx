import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home/Home";
import Array from "./algo/Array";
import Stack from "./algo/Stack";
import Queue from "./algo/Queue";
import Circularqueue from "./algo/Circularqueue";
import Priorityqueue from "./algo/Priorityqueue";
import Binary from "./algo/Binary";
import Linear from "./algo/Linear";
import Sorting from "./algo/Sorting";
import Inorder from "./algo/Inorder";
import Preorder from "./algo/Preorder";
import Postorder from "./algo/Postorder";
import Linklist from "./algo/Linklist";
import Linklistdouble from "./algo/Linklistdouble";
import AlgorithmPage from "./component/AlgorithmPage";
import Linklistcircular from "./algo/Linklistcircular";
import Sortinsertion from "./algo/Sortinsertion";
import About from "./component/About";
import Services from "./component/Services";
import Contact from "./component/Contact";
import Graph from "./algo/Graph";
import BubbleSortVisualization from "./algo/Selectionsort";
import SelectionSortVisualization from "./algo/Sortselection";
import QuickSortVisualization from "./algo/Quicksort";
import RadixSortVisualizer from "./algo/Radixsort";
import BFSVisualizer from "./algo/BFS";
import EncryptVisualizer from "./algo/EncryptVisualizer";
import DFSWithCode from "./algo/DFS";
import DijkstraVisualizer from "./algo/Dijikstra";
import FloydWarshallVisualizer from "./algo/FloydWarshall";
import AStarVisualizer from "./algo/Astar";
import LinearRegressionVisualizer from "./algo/LinearRegression";
import RSALearningModule from "./algo/RSA";
import ChatBot from "./algo/Chatbot";
import GeneticAlgorithmVisualizer from "./algo/GenericAlgorithm";
import MCTSVisualizer from "./algo/MonteCarloTreeSearch";
import HillClimbingVisualizer from "./algo/HillClimbing";
import BellmanFordVisualizer from "./algo/BellmanFord";
import GreedyBestFirstSearch from "./algo/GreedyAlgorithm";
import KNNInfo from "./algo/KNN";
import InteractiveKMeans from "./algo/KMeans";
import SVMInteractive from "./algo/SVM";
import RandomForestInteractive from "./algo/Randomforestcluster";
import PolynomialRegressionInteractive from "./algo/poly";

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/algorithms' element={<AlgorithmPage/>}></Route>
      <Route path='/array' element={<Array/>}></Route>
      <Route path='/stack' element={<Stack/>}></Route>
      <Route path='/binary' element={<Binary/>}></Route>
      <Route path='/linear' element={<Linear/>}></Route>
      <Route path='/sorting' element={<Sorting/>}></Route>
      <Route path='/insertionsort' element={<Sortinsertion/>}></Route>
      <Route path='/bubblesort' element={<BubbleSortVisualization/>}></Route>
      <Route path='/selectionsort' element={<SelectionSortVisualization/>}></Route>
      <Route path='/quicksort' element={<QuickSortVisualization/>}></Route>
      <Route path='/radixsort' element={<RadixSortVisualizer/>}></Route>


      <Route path='/list' element={<Linklist/>}></Route>
      <Route path='/queue' element={<Queue/>}></Route>
      <Route path='/inorder' element={<Inorder/>}></Route>
      <Route path='/preorder' element={<Preorder/>}></Route>
      <Route path='/postorder' element={<Postorder/>}></Route>
      <Route path='/circularqueue' element={<Circularqueue/>}></Route>
      <Route path='/priorityqueue' element={<Priorityqueue/>}></Route>

      <Route path='/doublylinkedlist' element={<Linklistdouble/>}></Route>
      <Route path='/circularlinkedlist' element={<Linklistcircular/>}></Route>
     <Route path='/about' element={<About/>}></Route> 
     <Route path='/services' element={<Services/>}></Route> 
     <Route path='/contact' element={<Contact/>}></Route> 

     <Route path='/graph' element={<Graph/>}></Route>
     <Route path='/bfsgraph' element={<BFSVisualizer/>}></Route>
     <Route path='/dfsgraph' element={<DFSWithCode/>}></Route> 
     <Route path='/dijkstras' element={<DijkstraVisualizer/>}></Route>
     <Route path='/warshall' element={<FloydWarshallVisualizer/>}></Route>
     <Route path='/Astar' element={<AStarVisualizer/>}></Route>  
       <Route path='/linearregression' element={<LinearRegressionVisualizer/>}></Route>  
      <Route path='/chatbot' element={<ChatBot/>}></Route>  
      <Route path='/rsa' element={<RSALearningModule/>}></Route> 
     <Route path='/encryption' element={<EncryptVisualizer/>}></Route> 

     <Route path='/geneticAlgo' element={<GeneticAlgorithmVisualizer/>}></Route>  
       <Route path='/MCTS' element={<MCTSVisualizer/>}></Route>  
      <Route path='/hillclimb' element={<HillClimbingVisualizer/>}></Route>  
      <Route path='/bellmanford' element={<BellmanFordVisualizer/>}></Route> 
     <Route path='/greedybest' element={<GreedyBestFirstSearch/>}></Route> 

     <Route path='/knn' element={<KNNInfo/>}></Route> 
     <Route path='/k-means' element={<InteractiveKMeans/>}></Route> 
     <Route path='/svm' element={<SVMInteractive/>}></Route> 
     <Route path='/randomforestcluster' element={<RandomForestInteractive/>}></Route> 
     <Route path='/polynomialRegression' element={<PolynomialRegressionInteractive/>}></Route> 


    </Routes>
    </>
  );
}

export default App;
