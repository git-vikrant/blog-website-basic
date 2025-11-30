package com.example.blog.controller;

import com.example.blog.model.BlogPost;
import com.example.blog.model.User;
import com.example.blog.repository.BlogPostRepository;
import com.example.blog.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "http://localhost:5173")
public class BlogController {

    @Autowired
    BlogPostRepository blogRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public List<BlogPost> getAllPosts() {
        return blogRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getPostById(@PathVariable Long id) {
        return blogRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public BlogPost createPost(@RequestBody BlogPost post, Principal principal) {
        User user = userRepository.findByUsername(principal.getName()).get();
        post.setAuthor(user);
        return blogRepository.save(post);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> updatePost(@PathVariable Long id, @RequestBody BlogPost postDetails, Principal principal) {
        return blogRepository.findById(id).map(post -> {
            if (!post.getAuthor().getUsername().equals(principal.getName())) {
                throw new RuntimeException("Unauthorized");
            }
            post.setTitle(postDetails.getTitle());
            post.setContent(postDetails.getContent());
            return ResponseEntity.ok(blogRepository.save(post));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePost(@PathVariable Long id, Principal principal) {
        return blogRepository.findById(id).map(post -> {
            if (!post.getAuthor().getUsername().equals(principal.getName())) {
                return ResponseEntity.status(403).build();
            }
            blogRepository.delete(post);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
