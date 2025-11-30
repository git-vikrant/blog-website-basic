package com.example.blog.controller;

import com.example.blog.model.BlogPost;
import com.example.blog.model.Comment;
import com.example.blog.model.User;
import com.example.blog.repository.BlogPostRepository;
import com.example.blog.repository.CommentRepository;
import com.example.blog.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;

@RestController
@RequestMapping("/api/posts/{postId}/comments")
@CrossOrigin(origins = "http://localhost:5173")
public class CommentController {

    @Autowired
    CommentRepository commentRepository;

    @Autowired
    BlogPostRepository blogRepository;

    @Autowired
    UserRepository userRepository;

    @PostMapping
    public Comment createComment(@PathVariable Long postId, @RequestBody Comment comment, Principal principal) {
        BlogPost post = blogRepository.findById(postId).orElseThrow(() -> new RuntimeException("Post not found"));
        User user = userRepository.findByUsername(principal.getName()).get();
        
        comment.setBlogPost(post);
        comment.setAuthor(user);
        return commentRepository.save(comment);
    }
}
