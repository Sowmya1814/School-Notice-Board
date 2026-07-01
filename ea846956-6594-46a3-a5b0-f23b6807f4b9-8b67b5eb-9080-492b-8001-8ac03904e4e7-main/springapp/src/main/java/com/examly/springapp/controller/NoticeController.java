package com.examly.springapp.controller;

import com.examly.springapp.model.Notice;
import com.examly.springapp.service.NoticeService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NoticeController {

    @Autowired
    private NoticeService noticeservice;

    @PostMapping("/api/notices/add")
    public Notice addNotice(@RequestBody Notice notice){
        return noticeservice.addNotice(notice);
    }

    @GetMapping("/api/notices/all")
    public List<Notice> getAllNotices(){
        return noticeservice.getAllNotices();
    }

   
}
