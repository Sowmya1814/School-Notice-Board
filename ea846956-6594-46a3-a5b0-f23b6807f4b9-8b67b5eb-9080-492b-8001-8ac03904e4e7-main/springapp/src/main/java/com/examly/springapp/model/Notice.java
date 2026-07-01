package com.examly.springapp.model;

import java.time.LocalDate;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.Id;
import javax.persistence.GenerationType;

@Entity
public class Notice {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String noticeTitle;
    private LocalDate noticeDate;
    private String noticeDescription;
    private String noticeCategory;
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getNoticeTitle() {
        return noticeTitle;
    }
    public void setNoticeTitle(String noticeTitle) {
        this.noticeTitle = noticeTitle;
    }
    public LocalDate getNoticeDate() {
        return noticeDate;
    }
    public void setNoticeDate(LocalDate noticeDate) {
        this.noticeDate = noticeDate;
    }
    public String getNoticeDescription() {
        return noticeDescription;
    }
    public void setNoticeDescription(String noticeDescription) {
        this.noticeDescription = noticeDescription;
    }
    public String getNoticeCategory() {
        return noticeCategory;
    }
    public void setNoticeCategory(String noticeCategory) {
        this.noticeCategory = noticeCategory;
    }

    public Notice(Long id, String noticeTitle, LocalDate noticeDate, String noticeDescription, String noticeCategory) {
        this.id = id;
        this.noticeTitle = noticeTitle;
        this.noticeDate = noticeDate;
        this.noticeDescription = noticeDescription;
        this.noticeCategory = noticeCategory;
    }
    
    public Notice() {
    }
    

    
}
