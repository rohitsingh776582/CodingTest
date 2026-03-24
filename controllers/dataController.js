
exports.getData =(req,res) =>{

    res.status(200).json({

         success: true,
         message:"Data fetched successfully",
         data:{id:1,name:"Sample Item"}
    })
}
